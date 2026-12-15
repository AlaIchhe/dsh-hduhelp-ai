import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { HduhelpAdapter, llmFailure } from '../lib/adapter.js';
import { HDUHELP_USER_AGENT } from '../lib/identity.js';
import { hasImageBlocks, normalizeResponsesUsage, toResponsesInput } from '../lib/responses.js';

function createTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hduhelp-adapter-test-'));
}

test('llmFailure carries matching own code and frozen failure for DSH 0.3 normalizeLlmFailure', () => {
  const err = llmFailure('quota exhausted', 'QUOTA', {
    status: 429,
    providerRetryAfterMs: 60000,
    requestId: 'mg_test123',
  });
  assert.equal(Object.getOwnPropertyDescriptor(err, 'code')?.value, 'QUOTA');
  assert.deepEqual(Object.getOwnPropertyDescriptor(err, 'failure')?.value, {
    message: 'quota exhausted',
    code: 'QUOTA',
    status: 429,
    providerRetryAfterMs: 60000,
    requestId: 'mg_test123',
  });
  assert.equal(Object.isFrozen(err.failure), true);
});

test('HduhelpAdapter satisfies DSH 0.3 LlmAdapter contract (retryPolicy, modalities, defaultEffort, prepareCall)', async () => {
  const dataDir = createTempDir();
  const originalFetch = globalThis.fetch;
  let capturedHeaders = null;

  try {
    globalThis.fetch = async (_url, init) => {
      capturedHeaders = init?.headers;
      return new Response(
        JSON.stringify({
          object: 'list',
          data: [
            {
              id: 'gpt-test',
              display_name: 'GPT Test',
              description: 'Test model description',
              source: 'hduhelp',
              connected: true,
              context_window: 128000,
              input_modalities: ['text', 'image', 'file', 'audio'],
              capabilities: { image_input: true, function_call: true },
              supported_reasoning_levels: ['auto', 'low', 'medium', 'high', 'high'],
              default_reasoning_level: 'medium',
            },
            {
              id: 'mismatched-default',
              display_name: 'Mismatched Default',
              source: 'hduhelp',
              context_window: 64000,
              input_modalities: ['text'],
              capabilities: { image_input: false, function_call: true },
              supported_reasoning_levels: ['medium', 'high'],
              default_reasoning_level: 'low',
            },
          ],
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    };

    const adapter = new HduhelpAdapter({
      providerId: 'hduhelp',
      displayName: '杭电助手',
      dataDir,
      getToken: () => 'tok-test',
      getSelected: () => new Set(['gpt-test', 'mismatched-default']),
    });

    await adapter.refreshModels(true);
    assert.equal(capturedHeaders['user-agent'], HDUHELP_USER_AGENT);
    assert.equal(adapter.catalog.length, 2);
    // DSH 0.3 ModelModality only admits 'text' | 'image'
    assert.deepEqual(adapter.catalog[0].modalities, ['text', 'image']);

    assert.deepEqual(adapter.providerInfo('hduhelp'), { id: 'hduhelp', name: '杭电助手' });

    const policy = adapter.providerRetryPolicy('hduhelp');
    assert.equal(policy.mode, 'normal');
    assert.equal(policy.retryableCodes.includes('QUOTA'), false);
    assert.equal(policy.retryableCodes.includes('STREAM_CLOSED'), true);
    assert.equal(policy.retryableCodes.includes('INVALID_TOOL_ARGUMENTS'), true);
    assert.ok(policy.initialDelayMs > 0);
    assert.ok(policy.maxDelayMs >= policy.initialDelayMs);
    assert.ok(policy.jitterRatio >= 0 && policy.jitterRatio <= 1);

    const target = adapter.imageRequestTarget('hduhelp', 'gpt-test', {
      width: 1024,
      height: 768,
      bytes: 54321,
    });
    assert.deepEqual(target, {
      width: 1024,
      height: 768,
      maxImageBytes: 54321,
      imageTargetBytes: 54321,
    });

    const prepared = await adapter.prepareCall('hduhelp', 'gpt-test', new AbortController().signal);
    assert.equal(prepared.model.id, 'gpt-test');
    assert.equal(prepared.model.description, 'Test model description');
    assert.deepEqual(prepared.model.inputModalities, ['text', 'image']);
    assert.equal(prepared.model.context.contextWindow, 128000);
    assert.deepEqual(prepared.model.reasoning.efforts.map((e) => e.id), ['auto', 'low', 'medium', 'high']);
    assert.equal(prepared.model.reasoning.efforts[0].name, '自动');
    assert.equal(prepared.model.reasoning.defaultEffort, 'medium');
    assert.equal(typeof prepared.stream, 'function');

    // defaultReasoning not present in supported_reasoning_levels must be omitted
    const resolvedMismatch = await adapter.resolveModel('hduhelp', 'mismatched-default');
    assert.equal(resolvedMismatch.reasoning.defaultEffort, undefined);
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});

test('toResponsesInput uses real Responses roles (assistant output_text, developer input_text) and rejects legacy shapes', () => {
  const messages = [
    { role: 'system', content: [{ type: 'text', text: 'sys' }] },
    {
      role: 'user',
      content: [
        { type: 'text', text: 'look at this ' },
        {
          type: 'image',
          offloaded: true,
          attachment: { attachmentId: 'att-1', name: 'diagram.png', width: 800, height: 600, bytes: 1000 },
        },
      ],
    },
    {
      role: 'assistant',
      content: [
        { type: 'text', text: 'checking' },
        { type: 'tool-call', id: 'call_1', name: 'read', arguments: '{}' },
      ],
    },
    {
      role: 'tool',
      toolCallId: 'call_1',
      content: [{ type: 'text', text: 'done' }],
    },
    {
      role: 'developer',
      content: [{ type: 'text', text: 'mid-turn note' }],
    },
  ];

  assert.equal(hasImageBlocks(messages), false);
  const { instructions, input } = toResponsesInput(messages);
  assert.equal(instructions, 'sys');
  assert.deepEqual(input[0], {
    type: 'message',
    role: 'user',
    content: [{ type: 'input_text', text: 'look at this [image offloaded: diagram.png]' }],
  });
  assert.deepEqual(input[1], {
    type: 'message',
    role: 'assistant',
    content: [{ type: 'output_text', text: 'checking' }],
  });
  assert.equal(input[2].type, 'function_call');
  assert.equal(input[2].call_id, 'call_1');
  assert.deepEqual(input[3], {
    type: 'function_call_output',
    call_id: 'call_1',
    output: 'done',
  });
  assert.deepEqual(input[4], {
    type: 'message',
    role: 'developer',
    content: [{ type: 'input_text', text: 'mid-turn note' }],
  });

  // Legacy snake_case tool_call_id is rejected
  assert.throws(
    () =>
      toResponsesInput([
        { role: 'assistant', content: [{ type: 'tool-call', id: 'c1', name: 'x', arguments: '{}' }] },
        { role: 'tool', tool_call_id: 'c1', content: [{ type: 'text', text: 'res' }] },
      ]),
    /toolCallId/,
  );
});

test('normalizeResponsesUsage computes disjoint DSH 0.3 TokenUsage including cache and reasoning tokens', () => {
  const usage = normalizeResponsesUsage({
    input_tokens: 150,
    input_tokens_details: {
      cached_tokens: 80,
      cache_write_tokens: 20,
    },
    output_tokens: 40,
    output_tokens_details: {
      reasoning_tokens: 15,
    },
    total_tokens: 190,
  });
  assert.deepEqual(usage, {
    inputTokens: 50,
    outputTokens: 40,
    cacheReadTokens: 80,
    cacheWriteTokens: 20,
    reasoningTokens: 15,
    totalTokens: 190,
  });
});

test('HduhelpAdapter streams reasoning_summary_text.delta, disjoint usage, image attachments, and attribution header', async () => {
  const dataDir = createTempDir();
  const originalFetch = globalThis.fetch;
  let capturedTarget = null;
  let capturedHeaders = null;

  try {
    globalThis.fetch = async (_url, init) => {
      capturedHeaders = init?.headers;
      const sse = [
        'data: {"type":"response.reasoning_summary_text.delta","delta":"thinking..."}',
        'data: {"type":"response.output_text.delta","delta":"ok"}',
        'data: {"type":"response.completed","response":{"status":"completed","usage":{"input_tokens":100,"input_tokens_details":{"cached_tokens":60,"cache_write_tokens":0},"output_tokens":12,"output_tokens_details":{"reasoning_tokens":7},"total_tokens":112}}}',
        '',
      ].join('\n');
      return new Response(sse, {
        status: 200,
        headers: {
          'content-type': 'text/event-stream',
          'x-hduhelp-model-request-id': 'mg_abc',
        },
      });
    };

    const adapter = new HduhelpAdapter({
      providerId: 'hduhelp',
      displayName: '杭电助手',
      dataDir,
      getToken: () => 'tok-test',
      getSelected: () => new Set(['vision-model']),
      getAttachments: () => ({
        async readImageRequest(_ref, target) {
          capturedTarget = target;
          return {
            bytes: 3,
            mediaType: 'image/png',
            data: Uint8Array.from([1, 2, 3]),
          };
        },
      }),
    });
    adapter.catalog = [
      {
        id: 'vision-model',
        name: 'Vision Model',
        contextWindow: 64000,
        vision: true,
        functionCall: true,
        visionConflict: false,
        modalities: ['text', 'image'],
        reasoningLevels: [],
        defaultReasoning: '',
      },
    ];
    adapter.catalogAt = Date.now();

    const chunks = [];
    for await (const chunk of adapter.stream({
      provider: 'hduhelp',
      model: 'vision-model',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: 'describe' },
            {
              type: 'image',
              attachment: { attachmentId: 'img-1', mediaType: 'image/png', width: 640, height: 480, bytes: 9999 },
            },
          ],
        },
      ],
    })) {
      chunks.push(chunk);
    }

    assert.equal(capturedHeaders['user-agent'], HDUHELP_USER_AGENT);
    assert.deepEqual(capturedTarget, {
      width: 640,
      height: 480,
      maxImageBytes: 9999,
      imageTargetBytes: 9999,
    });
    assert.ok(chunks.some((c) => c.type === 'reasoning-delta' && c.text === 'thinking...'));
    assert.ok(chunks.some((c) => c.type === 'text-delta' && c.text === 'ok'));
    const usageChunk = chunks.find((c) => c.type === 'usage');
    assert.deepEqual(usageChunk.usage, {
      inputTokens: 40,
      outputTokens: 12,
      cacheReadTokens: 60,
      reasoningTokens: 7,
      totalTokens: 112,
    });
    assert.ok(chunks.some((c) => c.type === 'finish' && c.reason.kind === 'stop'));
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});

test('HduhelpAdapter reports quota on 502 without internal double-retry and surfaces refusal/empty/quota errors with real DSH codes', async () => {
  const dataDir = createTempDir();
  const originalFetch = globalThis.fetch;
  const quotaEvents = [];

  try {
    const adapter = new HduhelpAdapter({
      providerId: 'hduhelp',
      displayName: '杭电助手',
      dataDir,
      getToken: () => 'tok-test',
      getSelected: () => new Set(['m1']),
      onQuota: (q) => quotaEvents.push(q),
    });
    adapter.catalog = [
      {
        id: 'm1',
        name: 'Model 1',
        contextWindow: 64000,
        vision: false,
        functionCall: true,
        visionConflict: false,
        modalities: ['text'],
        reasoningLevels: [],
        defaultReasoning: '',
      },
    ];
    adapter.catalogAt = Date.now();

    // 1. 502 must fail once (no internal retry) with code=SERVER, requestId, and still record quota headers
    let calls = 0;
    globalThis.fetch = async () => {
      calls += 1;
      return new Response(
        JSON.stringify({ error: { code: 'upstream_forbidden', message: '模型服务暂时不可用', type: 'server_error' } }),
        {
          status: 502,
          headers: {
            'content-type': 'application/json',
            'x-hduhelp-model-request-id': 'mg_502',
            'x-hduhelp-quota-5h-utilization': '0.12',
            'x-hduhelp-quota-5h-reset': '1797337277',
          },
        },
      );
    };

    await assert.rejects(
      async () => {
        for await (const _chunk of adapter.stream({
          provider: 'hduhelp',
          model: 'm1',
          messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }],
        })) { /* drain */ }
      },
      (err) => {
        assert.equal(err.code, 'SERVER');
        assert.equal(err.failure.code, 'SERVER');
        assert.equal(err.failure.status, 502);
        assert.equal(err.failure.requestId, 'mg_502');
        return true;
      },
    );
    assert.equal(calls, 1, 'adapter must not double-retry internally');
    assert.equal(quotaEvents.length, 1);
    assert.equal(quotaEvents[0].windows['5h'].utilization, 0.12);
    assert.equal(quotaEvents[0].exhausted, undefined);

    // 2. refusal delta -> CONTENT_REFUSED
    globalThis.fetch = async () =>
      new Response(
        [
          'data: {"type":"response.refusal.delta","delta":"cannot comply"}',
          'data: {"type":"response.completed","response":{"status":"completed"}}',
          '',
        ].join('\n'),
        { status: 200, headers: { 'content-type': 'text/event-stream', 'x-hduhelp-model-request-id': 'mg_refuse' } },
      );

    await assert.rejects(
      async () => {
        for await (const _chunk of adapter.stream({
          provider: 'hduhelp',
          model: 'm1',
          messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }],
        })) { /* drain */ }
      },
      (err) => {
        assert.equal(err.code, 'CONTENT_REFUSED');
        assert.equal(err.failure.requestId, 'mg_refuse');
        return true;
      },
    );

    // 3. empty completed stream -> EMPTY_RESPONSE
    globalThis.fetch = async () =>
      new Response(
        'data: {"type":"response.completed","response":{"status":"completed"}}\n',
        { status: 200, headers: { 'content-type': 'text/event-stream' } },
      );

    await assert.rejects(
      async () => {
        for await (const _chunk of adapter.stream({
          provider: 'hduhelp',
          model: 'm1',
          messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }],
        })) { /* drain */ }
      },
      (err) => err.code === 'EMPTY_RESPONSE' && err.failure.code === 'EMPTY_RESPONSE',
    );

    // 4. quota_exhausted 429 -> QUOTA with providerRetryAfterMs
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({ error: { code: 'quota_exhausted', message: 'quota reached' } }),
        {
          status: 429,
          headers: {
            'content-type': 'application/json',
            'retry-after': '120',
            'x-hduhelp-model-request-id': 'mg_quota',
          },
        },
      );

    await assert.rejects(
      async () => {
        for await (const _chunk of adapter.stream({
          provider: 'hduhelp',
          model: 'm1',
          messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }],
        })) { /* drain */ }
      },
      (err) => {
        assert.equal(err.code, 'QUOTA');
        assert.equal(err.failure.providerRetryAfterMs, 120000);
        assert.equal(err.failure.requestId, 'mg_quota');
        return true;
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});
