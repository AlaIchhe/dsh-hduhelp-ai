import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('lib/client.js loads via __ModuleLoader__ and registers canonical slots without hardcoded blue', async () => {
  const code = await fs.readFile(path.join(rootDir, 'lib/client.js'), 'utf8');
  assert.equal(/#1A5EC7/i.test(code), false, 'hardcoded #1A5EC7 color must be removed');
  assert.equal(/require\(["']node:/.test(code), false, 'must not require node built-ins');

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

  const mod = loaded.factory((id) => {
    if (id === 'react') {
      return {
        useState: () => [null, () => {}],
        useEffect: () => {},
        useCallback: (fn) => fn,
        useMemo: (fn) => fn(),
        useRef: () => ({ current: null }),
        createElement: () => null,
        Fragment: Symbol('Fragment'),
      };
    }
    throw new Error(`unexpected require: ${id}`);
  });

  assert.equal(mod.name, 'dsh-hduhelp-ai');
  assert.deepEqual([...mod.inject], ['slots', 'locale']);

  const slots = [];
  const ctx = {
    effect(fn) {
      fn();
      return () => {};
    },
    inject(_deps, fn) {
      fn(ctx);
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
        factory();
        return () => {};
      },
      register(meta) {
        slots.push(meta.name);
        return () => {};
      },
    },
  };
  mod.apply(ctx);
  assert.deepEqual(slots, ['conversation.input.right', 'settings.section']);
});
