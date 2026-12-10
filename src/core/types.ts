export type VendorId =
  | 'anthropic'
  | 'openai'
  | 'google'
  | 'meta'
  | 'xai'
  | 'deepseek'
  | 'qwen'
  | 'zhipu'
  | 'moonshot'
  | 'minimax';

export interface Vendor {
  id: VendorId;
  name: string;
  shortName: string;
  region: 'us' | 'cn';
  website: string;
  docsUrl: string;
  description: string;
}

export type ModelStatus = 'current' | 'legacy' | 'deprecated';
export type ArchitectureType = 'dense' | 'moe' | 'hybrid' | 'undisclosed';
export type WeightsAccess = 'proprietary' | 'open-weights';
export type ReasoningMode = 'none' | 'fixed-cot' | 'adaptive-effort' | 'hybrid-toggle';
export type Modality = 'text' | 'image' | 'audio' | 'video' | 'pdf' | 'code' | 'structured';
export type CapabilityArea =
  | 'reasoning'
  | 'coding'
  | 'agentic'
  | 'multimodal'
  | 'long-context'
  | 'tool-use'
  | 'efficiency'
  | 'safety';

export type CapabilitySupport = 'absent' | 'preview' | 'supported';

export type CapabilityTrackKey =
  | 'reasoningEffortControl'
  | 'nativeMultimodalVision'
  | 'nativeAudioOrVideo'
  | 'agenticComputerUse'
  | 'autonomousCoding'
  | 'longContext1M'
  | 'structuredToolUse'
  | 'openWeights';

export type CardDocumentType =
  | 'system-card-pdf'
  | 'model-card-pdf'
  | 'technical-report-pdf'
  | 'web-model-card'
  | 'announcement-card';

export interface ModelSpecs {
  architectureType: ArchitectureType;
  architectureDetails: string;
  parametersDisclosed: boolean;
  parametersTotalBillions: number | null;
  parametersActiveBillions: number | null;
  parametersLabel: string;
  weights: WeightsAccess;
  license: string;
  contextWindowTokens: number | null;
  contextLabel: string;
  maxOutputTokens: number | null;
  outputLabel: string;
  knowledgeCutoff: string;
  modalitiesIn: Modality[];
  modalitiesOut: Modality[];
  reasoningMode: ReasoningMode;
  reasoningNote: string;
  trainingDisclosure: 'detailed' | 'partial' | 'undisclosed';
  trainingNotes: string[];
}

export interface CapabilityMilestone {
  area: CapabilityArea;
  title: string;
  detail: string;
  kind: 'new' | 'upgraded' | 'limitation';
}

export interface VendorBenchmark {
  name: string;
  value: number;
  unit: '%' | 'elo' | 'score';
  mode?: string;
  note?: string;
}

export interface SecondarySource {
  label: string;
  url: string;
}

export interface ModelSource {
  cardType: CardDocumentType;
  primaryUrl: string;
  primaryLabel: string;
  archiveUrl?: string;
  secondaryUrls: SecondarySource[];
  verifiedAt: string;
}

export interface ModelSafety {
  framework: string;
  level: string;
  findings: string[];
  limitations: string[];
}

export type LifecycleEventKind =
  | 'announced-deprecation'
  | 'deprecated'
  | 'removed'
  | 'shutdown'
  | 'routed'
  | 'restored';

export type LifecycleSurface = 'api' | 'consumer-app' | 'cloud' | 'open-weights';

/** One dated, sourced change in where a model is available. */
export interface ModelLifecycleEvent {
  date: string;
  kind: LifecycleEventKind;
  surface: LifecycleSurface;
  note: string;
  replacementId?: string;
  replacementName?: string;
  sourceLabel: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface ModelCard {
  id: string;
  name: string;
  shortName: string;
  vendorId: VendorId;
  familyId: string;
  familyName: string;
  generation: string;
  predecessorId: string | null;
  releaseDate: string;
  cardDate: string;
  status: ModelStatus;
  featured: boolean;
  summary: string;
  releaseHighlight: string;
  specs: ModelSpecs;
  capabilityTracks: Record<CapabilityTrackKey, CapabilitySupport>;
  milestones: CapabilityMilestone[];
  deltaFromPredecessor: string[];
  safety: ModelSafety;
  benchmarks: VendorBenchmark[];
  kvasirKey?: string;
  kvasirNote?: string;
  lifecycleEvents?: ModelLifecycleEvent[];
  source: ModelSource;
}

export interface ArchiveEntry {
  modelId: string;
  url: string;
  finalUrl: string;
  filename: string;
  contentType: string;
  bytes: number;
  sha256: string;
  fetchedAt: string;
  status: 'archived' | 'blocked' | 'error';
  httpStatus?: number;
  note?: string;
}

export interface ArchiveManifest {
  updatedAt: string;
  entries: Record<string, ArchiveEntry>;
}
