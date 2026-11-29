/** Curated usage tier for the stack section. */
export type StackTier = "primary" | "occasional" | "touched" | "other";

/** Tool referenced by project stacks. */
export interface Technology {
  /** Technology identifier. */
  id: string;
  /** Display name for UI lists. */
  title: string;
  /** One sentence explaining tool purpose. */
  description: string;
  /** Icon source: local path or remote URL. */
  iconUrl: string;
  /** Homepage or repository URL. */
  source: string;
  /** Curated usage tier for the stack section. */
  tier: StackTier;
}
