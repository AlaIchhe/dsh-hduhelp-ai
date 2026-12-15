import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { apply } from '../lib/index.js';

function createTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hduhelp-routes-test-'));
}

function makeMockRes() {
  const res = {
    status: 0,
    headers: {},
    bodyText: '',
    writableEnded: false,
    writeHead(status, headers) {
      res.status = status;
      res.headers = headers;
    },
    end(buf) {
      res.writableEnded = true;
      res.bodyText = Buffer.isBuffer(buf) ? buf.toString('utf8') : String(buf || '');
    },
  };
  return res;
}

function makeHostCtx(routes, cleanups, onRegister) {
  const ctx = {
    logger: { info() {} },
    emit() {},
    get() {
      return undefined;
    },
    effect(fn) {
      const dispose = fn();
      if (typeof dispose === 'function') cleanups.push(dispose);
      return dispose;
    },
    inject(deps, fn) {
      if (deps.includes('llm')) {
        fn({
          ...ctx,
          llm: {
            registerAdapter(providers) {
              return onRegister(providers);
            },
          },
        });
      }
      if (deps.includes('webServer')) {
        fn({
          ...ctx,
          webServer: {
            register(route) {
              routes.set(route.path, route);
              return () => {
                routes.delete(route.path);
              };
            },
          },
        });
      }
    },
  };
  return ctx;
}

test('host routes enforce DSH 0.3 auth:required, owner peer, and custom header', async () => {
  const dataDir = createTempDir();
  const routes = new Map();
  let registeredProvider = null;
  let disposedAdapter = false;
  const cleanups = [];

  const ctx = makeHostCtx(routes, cleanups, (providers) => {
    registeredProvider = providers;
    return () => {
      disposedAdapter = true;
    };
  });

  try {
    apply(ctx, { dataDir });

    assert.deepEqual(registeredProvider, ['hduhelp']);
    assert.ok(routes.size >= 8);
    for (const route of routes.values()) {
      assert.equal(route.auth, 'required', `route ${route.path} must require authentication`);
    }

    const statusRoute = routes.get('/__hduhelp/status');
    assert.ok(statusRoute);

    // 1. Missing peer -> 403 forbidden-peer
    {
      const res = makeMockRes();
      await statusRoute.handler(
        { method: 'GET', headers: { host: 'dsh.home.alaic.xyz', 'x-dsh-hduhelp': '1' } },
        res,
        undefined,
      );
      assert.equal(res.status, 403);
      assert.equal(JSON.parse(res.bodyText).reason, 'forbidden-peer');
    }

    // 2. Non-owner peer (e.g. LiveShare guest) -> 403 forbidden-peer
    {
      const res = makeMockRes();
      await statusRoute.handler(
        { method: 'GET', headers: { host: 'dsh.home.alaic.xyz', 'x-dsh-hduhelp': '1' } },
        res,
        { principal: { kind: 'guest' } },
      );
      assert.equal(res.status, 403);
      assert.equal(JSON.parse(res.bodyText).reason, 'forbidden-peer');
    }

    // 3. Owner peer without custom header -> 403 missing-header
    {
      const res = makeMockRes();
      await statusRoute.handler(
        { method: 'GET', headers: { host: 'dsh.home.alaic.xyz' } },
        res,
        { principal: { kind: 'owner' } },
      );
      assert.equal(res.status, 403);
      assert.equal(JSON.parse(res.bodyText).reason, 'missing-header');
    }

    // 4. Owner peer + custom header (even via reverse-proxy domain) -> 200 ok
    {
      const res = makeMockRes();
      await statusRoute.handler(
        { method: 'GET', headers: { host: 'dsh.home.alaic.xyz', 'x-dsh-hduhelp': '1' } },
        res,
        { principal: { kind: 'owner' } },
      );
      assert.equal(res.status, 200);
      const body = JSON.parse(res.bodyText);
      assert.equal(body.ok, true);
      assert.equal(body.provider.registered, true);
    }

    // 5. Wrong HTTP method -> 405
    {
      const res = makeMockRes();
      await statusRoute.handler(
        { method: 'POST', headers: { host: 'dsh.home.alaic.xyz', 'x-dsh-hduhelp': '1' } },
        res,
        { principal: { kind: 'owner' } },
      );
      assert.equal(res.status, 405);
      assert.equal(JSON.parse(res.bodyText).reason, 'method-not-allowed');
    }

    for (const dispose of cleanups) dispose();
    assert.equal(disposedAdapter, true);
    assert.equal(routes.size, 0);
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});

test('host refresh parses Hertz accessTokenExpireAt and logout revokes session via /identity/auth/logout', async () => {
  const dataDir = createTempDir();
  const routes = new Map();
  const cleanups = [];
  const originalFetch = globalThis.fetch;
  const calls = [];

  fs.writeFileSync(
    path.join(dataDir, 'token.json'),
    JSON.stringify({
      access_token: 'old-access',
      refresh_token: 'old-refresh',
      user: '21050001',
      obtained_at: '2026-12-15T00:00:00Z',
      expires_at: Date.now() + 3_600_000,
    }),
    { mode: 0o600 },
  );

  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), method: init?.method, headers: init?.headers, body: init?.body });
    if (String(url).endsWith('/identity/auth/token/refresh')) {
      return new Response(
        JSON.stringify({
          code: 0,
          msg: 'success',
          data: {
            accessToken: 'new-access',
            refreshToken: 'new-refresh',
            accessTokenExpireAt: 1797405611,
            refreshTokenExpireAt: 1799911211,
          },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    if (String(url).endsWith('/identity/auth/logout')) {
      return new Response(
        JSON.stringify({ code: 0, msg: 'success', data: { revoked: true } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    return new Response(JSON.stringify({ object: 'list', data: [] }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };

  try {
    const ctx = makeHostCtx(routes, cleanups, () => () => {});
    apply(ctx, { dataDir });

    const owner = { principal: { kind: 'owner' } };
    const hdrs = { 'x-dsh-hduhelp': '1' };

    // 1. Refresh parses accessTokenExpireAt -> ms
    {
      const res = makeMockRes();
      await routes.get('/__hduhelp/refresh').handler({ method: 'POST', headers: hdrs }, res, owner);
      assert.equal(res.status, 200);
      const body = JSON.parse(res.bodyText);
      assert.equal(body.loggedIn, true);
      assert.equal(body.expiresAt, 1797405611000);
      const saved = JSON.parse(fs.readFileSync(path.join(dataDir, 'token.json'), 'utf8'));
      assert.equal(saved.access_token, 'new-access');
      assert.equal(saved.refresh_token, 'new-refresh');
      assert.equal(saved.expires_at, 1797405611000);
    }

    // 2. Logout calls remote /identity/auth/logout with Authorization & refreshToken, then clears local state
    {
      const res = makeMockRes();
      await routes.get('/__hduhelp/logout').handler({ method: 'POST', headers: hdrs }, res, owner);
      assert.equal(res.status, 200);
      const body = JSON.parse(res.bodyText);
      assert.equal(body.loggedIn, false);
      assert.equal(body.expiresAt, null);

      const logoutCall = calls.find((c) => c.url.endsWith('/identity/auth/logout'));
      assert.ok(logoutCall, 'logout must call /identity/auth/logout');
      assert.equal(logoutCall.method, 'POST');
      assert.equal(logoutCall.headers.authorization, 'Bearer new-access');
      assert.deepEqual(JSON.parse(logoutCall.body), { refreshToken: 'new-refresh' });
    }

    for (const dispose of cleanups) dispose();
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});
