import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { HduhelpAdapter } from '../lib/adapter.js';
import { hasImageBlocks, toResponsesInput } from '../lib/responses.js';

function createTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hduhelp-adapter-test-'));
}

test('HduhelpAdapter satisfies DSH 0.3 LlmAdapter contract (imageRequestTarget, retryPolicy, prepareCall)', async () => {
  const dataDir = createTempDir();
  try {
    const adapter = new HduhelpAdapter({
      providerId: 'hduhelp',
      displayName: '杭电助手',
      dataDir,
      getToken: () => 'tok-test',
      getSelected: () => new Set(['gpt-test']),
    });
    adapter.catalog = [
      {
        id: 'gpt-test',
        name: 'GPT Test',
        contextWindow: 128000,
        vision: true,
        functionCall: true,
        visionConflict: false,
        modalities: ['text', 'image'],
        reasoningLevels: ['low', 'medium', 'high'],
        defaultReasoning: 'medium',
      },
    ];
    adapter.catalogAt = Date.now();

    assert.deepEqual(adapter.providerInfo('hduhelp'), { id: 'hduhelp', name: '杭电助手' });

    const policy = adapter.providerRetryPolicy('hduhelp');
    assert.equal(policy.mode, 'normal');
    assert.equal(policy.retryableCodes.includes('QUOTA'), false);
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
    assert.equal(prepared.model.context.contextWindow, 128000);
    assert.equal(prepared.model.reasoning.defaultEffort, 'medium');
    assert.equal(typeof prepared.stream, 'function');
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});

test('offloaded image blocks are projected as placeholder text and skipped by hasImageBlocks', () => {
  const messages = [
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
  ];

  assert.equal(hasImageBlocks(messages), false);
  const { input } = toResponsesInput(messages);
  assert.equal(input.length, 1);
  assert.deepEqual(input[0], {
    type: 'message',
    role: 'user',
    content: [{ type: 'input_text', text: 'look at this [image offloaded: diagram.png]' }],
  });
});

test('HduhelpAdapter passes ImageRequestTarget to attachments.readImageRequest', async () => {
  const dataDir = createTempDir();
  const originalFetch = globalThis.fetch;
  let capturedTarget = null;

  try {
    globalThis.fetch = async () => {
      const sse = [
        'data: {"type":"response.output_text.delta","delta":"ok"}',
        'data: {"type":"response.completed","response":{"status":"completed","usage":{"input_tokens":10,"output_tokens":2}}}',
        '',
      ].join('\n');
      return new Response(sse, {
        status: 200,
        headers: { 'content-type': 'text/event-stream' },
      });
    };

    const adapter = new HduhelpAdapter({
      providerId: 'hduhelp',
      displayName: '杭电助手',
      dataDir,
      getToken: () => 'tok-test',
      getSelected: () => new Set(['vision-model']),
      getAttachments: () => ({
        async readImageRequest(ref, target) {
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

    assert.deepEqual(capturedTarget, {
      width: 640,
      height: 480,
      maxImageBytes: 9999,
      imageTargetBytes: 9999,
    });
    assert.ok(chunks.some((c) => c.type === 'text-delta' && c.text === 'ok'));
    assert.ok(chunks.some((c) => c.type === 'finish' && c.reason.kind === 'stop'));
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});
