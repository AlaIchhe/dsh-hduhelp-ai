import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('lib/client.js loads via __ModuleLoader__ and registers DSH 0.3 dual-seat slots with dsh-provider-ui v1.1+', async () => {
  const code = await fs.readFile(path.join(rootDir, 'lib/client.js'), 'utf8');
  assert.equal(/#1A5EC7/i.test(code), false, 'hardcoded #1A5EC7 color must be removed');
  assert.equal(/require\(["']node:/.test(code), false, 'must not require node built-ins');
  assert.equal(code.includes('@deepseek-ai/dsh-client-ui-primitives'), false, 'must not import private host primitives');

  const requiredIds = new Set([...code.matchAll(/require\(["']([^"']+)["']\)/g)].map((m) => m[1]));
  for (const id of requiredIds) {
    assert.ok(
      id === 'react' || id === 'react/jsx-runtime',
      `unexpected external require in client bundle: ${id}`,
    );
  }

  let loaded = null;
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(def) {
          loaded = def;
        },
      },
    },
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
  };
  vm.runInNewContext(code, sandbox);
  assert.ok(loaded && loaded.id === 'dsh-hduhelp-ai');

  const jsxStub = (type, props) => ({ type, props });
  const mod = loaded.factory((id) => {
    if (id === 'react') {
      return {
        useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
        useEffect: () => {},
        useInsertionEffect: () => {},
        useLayoutEffect: () => {},
        useCallback: (fn) => fn,
        useMemo: (fn) => fn(),
        useRef: (v) => ({ current: v }),
        useContext: () => ({}),
        createContext: (v) => ({ Provider: () => null, _currentValue: v }),
        createElement: jsxStub,
        Fragment: Symbol('Fragment'),
      };
    }
    if (id === 'react/jsx-runtime') {
      return {
        jsx: jsxStub,
        jsxs: jsxStub,
        Fragment: Symbol('Fragment'),
      };
    }
    throw new Error(`unexpected require: ${id}`);
  });

  assert.equal(mod.name, 'dsh-hduhelp-ai');
  assert.deepEqual([...mod.inject], ['slots', 'locale']);

  const registered = [];
  const disposed = [];
  const effectCleanups = [];
  const injectedDeps = [];

  const ctx = {
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === 'function') effectCleanups.push(cleanup);
      return () => {
        if (typeof cleanup === 'function') cleanup();
      };
    },
    inject(deps, fn) {
      injectedDeps.push([...deps]);
      const cleanup = fn(ctx);
      return {
        dispose() {
          if (typeof cleanup === 'function') cleanup();
        },
      };
    },
    locale: {
      register: () => () => {},
      bind: () => (k) => k,
    },
    modelDirectories: {
      directoryFor: () => ({ store: { getSnapshot: () => undefined, subscribe: () => () => {} } }),
    },
    slots: {
      inject(_name, factory) {
        const release = factory();
        return () => {
          if (typeof release === 'function') release();
        };
      },
      register(meta) {
        registered.push(meta);
        return () => {
          disposed.push(meta.name);
        };
      },
    },
  };

  mod.apply(ctx);

  assert.deepEqual(
    registered.map((m) => m.name),
    [
      'settings.section',
      'settings.section.icon',
      'plugins.bundle.config',
      'conversation.input.right',
    ],
  );
  assert.equal(registered[2].key, 'dsh-hduhelp-ai');
  assert.ok(
    injectedDeps.some((deps) => deps.includes('slots') && deps.includes('theme') && deps.includes('uiResponsive')),
    'dsh-provider-ui should inject slots, theme, and uiResponsive',
  );

  for (const cleanup of effectCleanups.reverse()) cleanup();
  assert.equal(disposed.length, 4, 'disposing plugin should release all 4 slot registrations');
});
