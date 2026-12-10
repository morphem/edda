import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const VENDORS_PATH = resolve(ROOT, 'src/data/vendors.json');
const MODELS_PATH = resolve(ROOT, 'src/data/models.json');
const MANIFEST_PATH = resolve(ROOT, 'src/data/archive-manifest.json');

const VALID_VENDORS = new Set([
  'anthropic',
  'openai',
  'google',
  'meta',
  'xai',
  'deepseek',
  'qwen',
  'zhipu',
  'moonshot',
  'minimax',
]);
const VALID_STATUS = new Set(['current', 'legacy', 'deprecated']);
const VALID_LIFECYCLE_KINDS = new Set(['announced-deprecation', 'deprecated', 'removed', 'shutdown', 'routed', 'restored']);
const VALID_LIFECYCLE_SURFACES = new Set(['api', 'consumer-app', 'cloud', 'open-weights']);
const TODAY = new Date().toISOString().slice(0, 10);
const VALID_ARCH = new Set(['dense', 'moe', 'hybrid', 'undisclosed']);
const VALID_WEIGHTS = new Set(['proprietary', 'open-weights']);
const VALID_REASONING = new Set(['none', 'fixed-cot', 'adaptive-effort', 'hybrid-toggle']);
const VALID_DISCLOSURE = new Set(['detailed', 'partial', 'undisclosed']);
const VALID_MODALITIES = new Set(['text', 'image', 'audio', 'video', 'pdf', 'code', 'structured']);
const VALID_AREAS = new Set(['reasoning', 'coding', 'agentic', 'multimodal', 'long-context', 'tool-use', 'efficiency', 'safety']);
const VALID_KINDS = new Set(['new', 'upgraded', 'limitation']);
const VALID_SUPPORT = new Set(['absent', 'preview', 'supported']);
const VALID_CARD_TYPES = new Set([
  'system-card-pdf',
  'model-card-pdf',
  'technical-report-pdf',
  'web-model-card',
  'announcement-card',
]);
const TRACK_KEYS = [
  'reasoningEffortControl',
  'nativeMultimodalVision',
  'nativeAudioOrVideo',
  'agenticComputerUse',
  'autonomousCoding',
  'longContext1M',
  'structuredToolUse',
  'openWeights',
];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isHttpsUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}

function assert(condition, message, errors) {
  if (!condition) errors.push(message);
}

function validate() {
  const errors = [];
  const vendors = JSON.parse(readFileSync(VENDORS_PATH, 'utf8'));
  const models = JSON.parse(readFileSync(MODELS_PATH, 'utf8'));
  const manifest = existsSync(MANIFEST_PATH)
    ? JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'))
    : { updatedAt: '', entries: {} };

  assert(Array.isArray(vendors) && vendors.length >= 6, 'vendors.json must contain at least 6 vendors.', errors);
  const vendorById = new Map();
  for (const vendor of vendors) {
    assert(SLUG.test(vendor.id || ''), `Vendor id "${vendor.id}" must be a lowercase slug.`, errors);
    assert(VALID_VENDORS.has(vendor.id), `Vendor ${vendor.id}: unknown vendor id.`, errors);
    assert(isHttpsUrl(vendor.website), `Vendor ${vendor.id}: website must be HTTPS.`, errors);
    assert(isHttpsUrl(vendor.docsUrl), `Vendor ${vendor.id}: docsUrl must be HTTPS.`, errors);
    vendorById.set(vendor.id, vendor);
  }

  assert(Array.isArray(models) && models.length >= 18, `models.json must contain at least 18 models (found ${models?.length ?? 0}).`, errors);
  const modelById = new Map();
  const seenVendors = new Set();

  for (const model of models) {
    const tag = `Model ${model.id || '<missing-id>'}`;
    assert(SLUG.test(model.id || ''), `${tag}: id must be a lowercase slug.`, errors);
    assert(!modelById.has(model.id), `${tag}: duplicate model id.`, errors);
    modelById.set(model.id, model);

    const vendor = vendorById.get(model.vendorId);
    assert(Boolean(vendor), `${tag}: unknown vendorId "${model.vendorId}".`, errors);
    seenVendors.add(model.vendorId);

    assert(typeof model.name === 'string' && model.name.length >= 2, `${tag}: missing name.`, errors);
    assert(typeof model.shortName === 'string' && model.shortName.length >= 2, `${tag}: missing shortName.`, errors);
    assert(SLUG.test(model.familyId || ''), `${tag}: familyId must be a lowercase slug.`, errors);
    assert(typeof model.familyName === 'string' && model.familyName.length >= 2, `${tag}: missing familyName.`, errors);
    assert(ISO_DATE.test(model.releaseDate || ''), `${tag}: releaseDate must be YYYY-MM-DD.`, errors);
    assert(ISO_DATE.test(model.cardDate || ''), `${tag}: cardDate must be YYYY-MM-DD.`, errors);
    assert(VALID_STATUS.has(model.status), `${tag}: invalid status "${model.status}".`, errors);
    assert(typeof model.featured === 'boolean', `${tag}: featured must be boolean.`, errors);
    assert(typeof model.summary === 'string' && model.summary.length >= 25, `${tag}: summary is too short.`, errors);
    assert(typeof model.releaseHighlight === 'string' && model.releaseHighlight.length >= 10, `${tag}: releaseHighlight is too short.`, errors);

    // Specs checks
    const s = model.specs || {};
    assert(VALID_ARCH.has(s.architectureType), `${tag}: invalid architectureType "${s.architectureType}".`, errors);
    assert(typeof s.architectureDetails === 'string' && s.architectureDetails.length >= 4, `${tag}: missing architectureDetails.`, errors);
    assert(typeof s.parametersDisclosed === 'boolean', `${tag}: parametersDisclosed must be boolean.`, errors);
    if (!s.parametersDisclosed) {
      assert(s.parametersTotalBillions === null && s.parametersActiveBillions === null, `${tag}: undisclosed parameters must have null numeric fields.`, errors);
      assert(typeof s.parametersLabel === 'string' && /undisclosed/i.test(s.parametersLabel), `${tag}: undisclosed parametersLabel must state Undisclosed.`, errors);
    } else {
      assert(typeof s.parametersTotalBillions === 'number' && s.parametersTotalBillions > 0, `${tag}: disclosed parametersTotalBillions must be positive.`, errors);
    }
    assert(VALID_WEIGHTS.has(s.weights), `${tag}: invalid weights "${s.weights}".`, errors);
    assert(typeof s.license === 'string' && s.license.length >= 2, `${tag}: missing license.`, errors);
    assert(s.contextWindowTokens === null || (typeof s.contextWindowTokens === 'number' && s.contextWindowTokens > 0), `${tag}: invalid contextWindowTokens.`, errors);
    assert(typeof s.contextLabel === 'string' && s.contextLabel.length >= 2, `${tag}: missing contextLabel.`, errors);
    assert(s.maxOutputTokens === null || (typeof s.maxOutputTokens === 'number' && s.maxOutputTokens > 0), `${tag}: invalid maxOutputTokens.`, errors);
    assert(typeof s.outputLabel === 'string' && s.outputLabel.length >= 2, `${tag}: missing outputLabel.`, errors);
    assert(typeof s.knowledgeCutoff === 'string' && s.knowledgeCutoff.length >= 4, `${tag}: missing knowledgeCutoff.`, errors);
    assert(Array.isArray(s.modalitiesIn) && s.modalitiesIn.length >= 1 && s.modalitiesIn.every((m) => VALID_MODALITIES.has(m)), `${tag}: invalid modalitiesIn.`, errors);
    assert(Array.isArray(s.modalitiesOut) && s.modalitiesOut.length >= 1 && s.modalitiesOut.every((m) => VALID_MODALITIES.has(m)), `${tag}: invalid modalitiesOut.`, errors);
    assert(VALID_REASONING.has(s.reasoningMode), `${tag}: invalid reasoningMode "${s.reasoningMode}".`, errors);
    assert(typeof s.reasoningNote === 'string' && s.reasoningNote.length >= 5, `${tag}: missing reasoningNote.`, errors);
    assert(VALID_DISCLOSURE.has(s.trainingDisclosure), `${tag}: invalid trainingDisclosure.`, errors);
    assert(Array.isArray(s.trainingNotes) && s.trainingNotes.length >= 1, `${tag}: trainingNotes must have at least one note.`, errors);

    // Capability tracks
    const tracks = model.capabilityTracks || {};
    for (const key of TRACK_KEYS) {
      assert(VALID_SUPPORT.has(tracks[key]), `${tag}: capabilityTracks.${key} must be absent|preview|supported.`, errors);
    }
    assert(
      (s.weights === 'open-weights') === (tracks.openWeights === 'supported'),
      `${tag}: capabilityTracks.openWeights must match specs.weights.`,
      errors,
    );

    // Milestones
    assert(Array.isArray(model.milestones) && model.milestones.length >= 2, `${tag}: milestones must contain at least 2 entries.`, errors);
    for (const milestone of model.milestones || []) {
      assert(VALID_AREAS.has(milestone.area), `${tag}: invalid milestone area "${milestone.area}".`, errors);
      assert(VALID_KINDS.has(milestone.kind), `${tag}: invalid milestone kind "${milestone.kind}".`, errors);
      assert(typeof milestone.title === 'string' && milestone.title.length >= 3, `${tag}: milestone missing title.`, errors);
      assert(typeof milestone.detail === 'string' && milestone.detail.length >= 10, `${tag}: milestone missing detail.`, errors);
    }

    assert(Array.isArray(model.deltaFromPredecessor), `${tag}: deltaFromPredecessor must be an array.`, errors);
    if (model.predecessorId) {
      assert(model.deltaFromPredecessor.length >= 1, `${tag}: model with predecessorId must list at least one deltaFromPredecessor.`, errors);
    }

    // Safety
    const safety = model.safety || {};
    assert(typeof safety.framework === 'string' && safety.framework.length >= 3, `${tag}: safety.framework required.`, errors);
    assert(typeof safety.level === 'string' && safety.level.length >= 2, `${tag}: safety.level required.`, errors);
    assert(Array.isArray(safety.findings) && safety.findings.length >= 1, `${tag}: safety.findings must have at least one item.`, errors);
    assert(Array.isArray(safety.limitations) && safety.limitations.length >= 1, `${tag}: safety.limitations must have at least one item.`, errors);

    // Benchmarks
    assert(Array.isArray(model.benchmarks), `${tag}: benchmarks must be an array.`, errors);
    for (const bench of model.benchmarks || []) {
      assert(typeof bench.name === 'string' && bench.name.length >= 2, `${tag}: benchmark missing name.`, errors);
      assert(typeof bench.value === 'number' && Number.isFinite(bench.value), `${tag}: benchmark ${bench.name} must have finite numeric value.`, errors);
      assert(['%', 'elo', 'score'].includes(bench.unit), `${tag}: benchmark ${bench.name} has invalid unit "${bench.unit}".`, errors);
    }

    // Availability history (optional)
    if (model.lifecycleEvents !== undefined) {
      assert(Array.isArray(model.lifecycleEvents), `${tag}: lifecycleEvents must be an array.`, errors);
      let previous = '';
      for (const [i, ev] of (model.lifecycleEvents || []).entries()) {
        const at = `${tag}: lifecycleEvents[${i}]`;
        assert(ISO_DATE.test(ev.date || ''), `${at}.date must be YYYY-MM-DD.`, errors);
        assert((ev.date || '') >= previous, `${at}: events must be in chronological order.`, errors);
        previous = ev.date || previous;
        assert(VALID_LIFECYCLE_KINDS.has(ev.kind), `${at}: invalid kind "${ev.kind}".`, errors);
        assert(VALID_LIFECYCLE_SURFACES.has(ev.surface), `${at}: invalid surface "${ev.surface}".`, errors);
        assert(typeof ev.note === 'string' && ev.note.length >= 20, `${at}.note is too short.`, errors);
        assert(ISO_DATE.test(ev.verifiedAt || ''), `${at}.verifiedAt must be YYYY-MM-DD.`, errors);
        assert(typeof ev.sourceLabel === 'string' && ev.sourceLabel.length >= 4, `${at}.sourceLabel required.`, errors);
        assert(isHttpsUrl(ev.sourceUrl), `${at}.sourceUrl must be HTTPS.`, errors);
        assert(!(ev.replacementId && ev.replacementName), `${at}: set replacementId or replacementName, not both.`, errors);
        if (ev.replacementId !== undefined) {
          assert(models.some((m) => m.id === ev.replacementId), `${at}: replacementId "${ev.replacementId}" is not in the catalog.`, errors);
        }
        if (model.status === 'current' && ev.surface === 'api' && (ev.kind === 'shutdown' || ev.kind === 'removed')) {
          assert(ev.date > TODAY, `${at}: a current model cannot have a past API ${ev.kind}.`, errors);
        }
      }
    }

    // Primary sources
    const src = model.source || {};
    assert(VALID_CARD_TYPES.has(src.cardType), `${tag}: invalid source.cardType "${src.cardType}".`, errors);
    assert(isHttpsUrl(src.primaryUrl), `${tag}: source.primaryUrl must be HTTPS.`, errors);
    if (src.archiveUrl !== undefined) {
      assert(isHttpsUrl(src.archiveUrl), `${tag}: source.archiveUrl must be HTTPS when set.`, errors);
    }
    assert(typeof src.primaryLabel === 'string' && src.primaryLabel.length >= 4, `${tag}: source.primaryLabel required.`, errors);
    assert(ISO_DATE.test(src.verifiedAt || ''), `${tag}: source.verifiedAt must be YYYY-MM-DD.`, errors);
    assert(Array.isArray(src.secondaryUrls), `${tag}: source.secondaryUrls must be an array.`, errors);
    for (const sec of src.secondaryUrls || []) {
      assert(typeof sec.label === 'string' && sec.label.length >= 2, `${tag}: secondary source missing label.`, errors);
      assert(isHttpsUrl(sec.url), `${tag}: secondary source "${sec.label}" must be HTTPS.`, errors);
    }
  }

  // Coverage of all 10 labs
  for (const vendorId of VALID_VENDORS) {
    assert(seenVendors.has(vendorId), `models.json must cover vendor "${vendorId}".`, errors);
  }

  // Lineage chronology & cycle checks
  for (const model of models) {
    if (!model.predecessorId) continue;
    const parent = modelById.get(model.predecessorId);
    assert(Boolean(parent), `Model ${model.id}: predecessorId "${model.predecessorId}" not found.`, errors);
    if (parent) {
      assert(
        parent.releaseDate <= model.releaseDate,
        `Model ${model.id} (${model.releaseDate}) cannot precede predecessor ${parent.id} (${parent.releaseDate}).`,
        errors,
      );
    }
    const visited = new Set([model.id]);
    let cursor = parent;
    while (cursor) {
      if (visited.has(cursor.id)) {
        errors.push(`Model ${model.id}: cycle detected in predecessorId chain.`);
        break;
      }
      visited.add(cursor.id);
      cursor = cursor.predecessorId ? modelById.get(cursor.predecessorId) : undefined;
    }
  }

  // Validate manifest entries if present
  const manifestEntries = manifest.entries || {};
  for (const [id, entry] of Object.entries(manifestEntries)) {
    if (!modelById.has(id)) {
      errors.push(`archive-manifest.json: entry "${id}" does not match any model in models.json.`);
    }
    if (entry.status === 'archived') {
      assert(/^[a-f0-9]{64}$/.test(entry.sha256 || ''), `archive-manifest.json: ${id} archived entry requires a 64-hex SHA-256.`, errors);
      assert(typeof entry.bytes === 'number' && entry.bytes > 0, `archive-manifest.json: ${id} archived entry requires positive byte count.`, errors);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Data validation failed (${errors.length} issues):\n- ${errors.join('\n- ')}`);
  }

  const archivedCount = Object.values(manifestEntries).filter((e) => e.status === 'archived').length;
  console.log(
    `Validated ${models.length} models across ${seenVendors.size}/${vendors.length} independent labs. Archive manifest: ${archivedCount}/${models.length} archived.`,
  );
}

try {
  validate();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
