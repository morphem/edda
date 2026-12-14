import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;
const modelPages = globSync('models/*/index.html', { cwd: root }).sort();

export default defineConfig({
  base: './',
  plugins: [{
    name: 'static-model-directory',
    transformIndexHtml(html, context) {
      if (context.filename !== resolve(root, 'index.html')) return html;
      const directory = readFileSync(resolve(root, 'models/directory.inc'), 'utf8');
      return html.replace('<tbody id="catalog-rows">', (start) => start + directory);
    },
  }],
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
