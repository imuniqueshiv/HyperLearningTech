export type HeroSceneId = "algorithm" | "notes" | "ai" | "scientific" | "pyq";

export interface SceneDefinition {
  id: HeroSceneId;
  code: string;
  label: string;
  shortLabel: string;
  breadcrumbLeaf: string;
  durationMs: number;
}

export interface BinarySearchStep {
  stepIndex: number;
  low: number;
  high: number;
  mid: number | null;
  activeLine: number;
  comparison: string;
  operation: string;
  eliminatedIndices: number[];
  foundIndex: number | null;
  status:
    | "init"
    | "compare"
    | "narrow-left"
    | "narrow-right"
    | "found"
    | "not-found";
}

export interface BinarySearchDataset {
  id: string;
  label: string;
  array: readonly number[];
  target: number;
}

export interface StudyUnitDemo {
  id: string;
  unitNumber: string;
  subjectCode: string;
  title: string;
  subtitle: string;
  keyEquation: string;
  equationCaption: string;
  notes: readonly string[];
  keyTerms: readonly { term: string; detail: string }[];
  weightage: string;
  relatedPyqLabel: string;
  href: string;
}

export interface AiStepDemo {
  id: string;
  heading: string;
  body: string;
  formula?: string;
}

export interface AiPromptDemo {
  id: string;
  subjectCode: string;
  unitLabel: string;
  question: string;
  marksBadge: string;
  steps: readonly AiStepDemo[];
  checklist: readonly string[];
  href: string;
}

export interface VerifiedPyqItem {
  id: string;
  exam: string;
  paperSlug: string;
  questionRef: string;
  unit: string;
  topic: string;
  questionText: string;
  marks: string;
  answerOutline: readonly string[];
  href: string;
}
