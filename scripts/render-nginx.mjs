import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';

import { themeScript } from './check-links.mjs';

function sha256(text) {
  return createHash('sha256').update(text, 'utf8').digest('base64');
}

try {
  const index = 'dist/index.html';
  const { content } = themeScript(readFileSync(index, 'utf8'), index);
  const digest = sha256(content);
  for (const file of globSync('dist/models/*/index.html').sort()) {
    const modelScript = themeScript(readFileSync(file, 'utf8'), file);
    if (sha256(modelScript.content) !== digest) {
      throw new Error(file + ': The theme-init script must match ' + index + '.');
    }
  }
  const template = readFileSync('deploy/nginx.conf.template', 'utf8');
  if (template.split('__THEME_HASH__').length !== 2) {
    throw new Error('deploy/nginx.conf.template: Include exactly one theme hash placeholder.');
  }

  const cspHash = sha256(content.replace(/\r\n?/g, '\n'));
  writeFileSync('nginx.generated.conf', template.replace('__THEME_HASH__', 'sha256-' + cspHash));
  console.log('Rendered nginx.generated.conf with CSP hash sha256-' + cspHash.slice(0, 12) + '...');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
