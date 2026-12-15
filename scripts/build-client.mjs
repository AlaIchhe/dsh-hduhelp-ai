import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entry = path.join(rootDir, 'src/client/index.tsx');
const outFile = path.join(rootDir, 'lib/client.js');

const result = await esbuild.build({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2024',
  jsx: 'automatic',
  external: ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client'],
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  logLevel: 'info',
});

const code = result.outputFiles[0]?.text ?? '';
if (/require\(["']node:/.test(code)) {
  throw new Error('Client bundle must not require node:* built-ins');
}

const wrapped = [
  '// Generated from src/client/index.tsx via scripts/build-client.mjs — do not edit directly.',
  '(function (root) {',
  '  if (!root || !root.__ModuleLoader__ || typeof root.__ModuleLoader__.load !== "function") return;',
  '  root.__ModuleLoader__.load({',
  '    id: "dsh-hduhelp-ai",',
  '    factory: function (require) {',
  '      var module = { exports: {} };',
  '      var exports = module.exports;',
  code,
  '      return module.exports;',
  '    },',
  '  });',
  '})(typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : null);',
  '',
].join('\n');

await fs.mkdir(path.dirname(outFile), { recursive: true });
await fs.writeFile(outFile, wrapped, 'utf8');
console.log(`Built ${outFile} (${Buffer.byteLength(wrapped, 'utf8')} bytes)`);
