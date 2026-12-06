import type { ArchiveManifest, ModelCard, Vendor } from '../core/types.ts';
import archiveManifestRaw from './archive-manifest.json';
import modelsRaw from './models.json';
import vendorsRaw from './vendors.json';

export const VENDORS: readonly Vendor[] = vendorsRaw as Vendor[];
export const MODELS: readonly ModelCard[] = modelsRaw as ModelCard[];
export const ARCHIVE_MANIFEST: ArchiveManifest = archiveManifestRaw as ArchiveManifest;

export const VENDOR_BY_ID: ReadonlyMap<string, Vendor> = new Map(VENDORS.map((v) => [v.id, v]));
export const MODEL_BY_ID: ReadonlyMap<string, ModelCard> = new Map(MODELS.map((m) => [m.id, m]));
