export interface GentleModalPick {
  id: string;
  topic: string;
  question: string;
  description: string;
  ctaLabel: string;
  image: string;
  href: string;
}

export interface PickModalContextInput {
  intent?: string;
  source?: string;
  dismissedInSession?: boolean;
  alreadyClaimedFreebie?: boolean;
}

export declare function pickModalByAiContext(
  input?: PickModalContextInput
): GentleModalPick | null;
