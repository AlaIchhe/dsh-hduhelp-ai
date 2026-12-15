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

test('host routes enforce DSH 0.3 auth:required, owner peer, and custom header', async () => {
  const dataDir = createTempDir();
  const routes = new Map();
  let registeredProvider = null;
  let disposedAdapter = false;
  const cleanups = [];

  const ctx = {
    logger: { info() {} },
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
              registeredProvider = providers;
              return () => {
                disposedAdapter = true;
              };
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
