import { globSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;
const modelPages = globSync('models/*/index.html', { cwd: root }).sort();

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    assetsInlineLimit: 0,
    rollupOptions: {
      input: ['index.html', ...modelPages].map((file) => resolve(root, file)),
    },
    target: 'es2022',
    sourcemap: false,
  },
});
