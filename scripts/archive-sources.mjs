import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const MODELS_PATH = resolve(ROOT, 'src/data/models.json');
const MANIFEST_PATH = resolve(ROOT, 'src/data/archive-manifest.json');
const ARCHIVE_DIR = resolve(ROOT, 'archive');

const force = process.argv.includes('--force');
const onlyArg = process.argv.find((arg) => arg.startsWith('--only='));
const onlySet = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',').filter(Boolean)) : null;

function readJson(path, fallback) {
  if (!existsSync(path)) return fallback;
  return JSON.parse(readFileSync(path, 'utf8'));
}

function extensionFor(contentType, url) {
  const ct = (contentType || '').toLowerCase();
  if (ct.includes('pdf') || url.toLowerCase().includes('.pdf') || url.includes('/pdf/')) return 'pdf';
  if (ct.includes('markdown') || url.toLowerCase().endsWith('.md')) return 'md';
  if (ct.includes('json')) return 'json';
  return 'html';
}

function sha256Hex(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

async function fetchOne(model, existingEntry) {
  const targetUrl = model.source.archiveUrl || model.source.primaryUrl;
  const cachedFile = existingEntry?.filename ? resolve(ARCHIVE_DIR, existingEntry.filename) : null;
  if (!force && existingEntry?.status === 'archived' && existingEntry.url === targetUrl && cachedFile && existsSync(cachedFile)) {
    console.log(`[skip] ${model.id}: already archived (${existingEntry.filename})`);
    return existingEntry;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 35000);
  try {
    const response = await fetch(targetUrl, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': 'EddaModelCardArchiver/0.1 (+https://edda.blinkneuron.eu)',
        accept: 'application/pdf,text/html,text/markdown,application/xhtml+xml;q=0.9,*/*;q=0.8',
      },
    });
    const fetchedAt = new Date().toISOString().slice(0, 10);
    if (!response.ok) {
      console.warn(`[warn] ${model.id}: HTTP ${response.status} from ${targetUrl}`);
      return {
        modelId: model.id,
        url: targetUrl,
        finalUrl: response.url || targetUrl,
        filename: existingEntry?.filename || '',
        contentType: response.headers.get('content-type') || 'unknown',
        bytes: 0,
        sha256: existingEntry?.sha256 || '',
        fetchedAt,
        status: response.status === 403 || response.status === 429 ? 'blocked' : 'error',
        httpStatus: response.status,
        note: `HTTP ${response.status} while archiving primary source.`,
      };
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    const contentType = (response.headers.get('content-type') || 'application/octet-stream').split(';')[0].trim();
    const ext = extensionFor(contentType, response.url || targetUrl);
    const filename = `${model.id}.${ext}`;
    const outPath = resolve(ARCHIVE_DIR, filename);
    writeFileSync(outPath, buffer);
    const digest = sha256Hex(buffer);
    console.log(`[ok]   ${model.id}: ${filename} (${(buffer.length / 1024).toFixed(1)} KB, ${contentType})`);
    return {
      modelId: model.id,
      url: targetUrl,
      finalUrl: response.url || targetUrl,
      filename,
      contentType,
      bytes: buffer.length,
      sha256: digest,
      fetchedAt,
      status: 'archived',
      httpStatus: response.status,
    };
  } catch (error) {
    const fetchedAt = new Date().toISOString().slice(0, 10);
    console.warn(`[err]  ${model.id}: ${error.message}`);
    return {
      modelId: model.id,
      url: targetUrl,
      finalUrl: targetUrl,
      filename: existingEntry?.filename || '',
      contentType: existingEntry?.contentType || 'unknown',
      bytes: existingEntry?.bytes || 0,
      sha256: existingEntry?.sha256 || '',
      fetchedAt,
      status: 'error',
      note: error.message,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  if (!existsSync(MODELS_PATH)) {
    throw new Error('src/data/models.json does not exist yet.');
  }
  mkdirSync(ARCHIVE_DIR, { recursive: true });
  const models = readJson(MODELS_PATH, []);
  const manifest = readJson(MANIFEST_PATH, { updatedAt: '', entries: {} });
  const entries = { ...(manifest.entries || {}) };

  const targets = onlySet ? models.filter((m) => onlySet.has(m.id)) : models;
  for (const model of targets) {
    const result = await fetchOne(model, entries[model.id]);
    entries[model.id] = result;
  }

  const nextManifest = {
    updatedAt: new Date().toISOString().slice(0, 10),
    entries,
  };
  writeFileSync(MANIFEST_PATH, JSON.stringify(nextManifest, null, 2) + '\n');

  const archived = Object.values(entries).filter((e) => e.status === 'archived').length;
  console.log(`Archive manifest written: ${archived}/${Object.keys(entries).length} sources archived.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
