import type { YearMonth } from "../lib/format";
import type { Technology } from "./technologies.types";

/** Screenshot of a shipped interface. */
export interface ProjectImage {
  /** Path under `src/assets/projects`. */
  file: string;
  /** Text alternative for readers without the image. */
  alt: string;
}

/** Single engagement shown in timeline. */
export interface Project {
  /** Project identifier. */
  id: string;
  /** Company or product name. */
  title: string;
  /** One-line summary for cards. */
  shortDescription: string;
  /** Long text for detail view; inline HTML allowed. */
  fullDescription: string;
  /** Job title */
  role: string;

  /** First working month. */
  startDate: YearMonth;
  /** Last working month; null marks ongoing work. */
  endDate: YearMonth | null;

  /** Ordered gallery; first image serves as thumbnail. */
  images: ProjectImage[];
  /** Tools used on project. */
  stack: Technology[];
  /** Case slugs linked from this card; empty when no case exists. */
  cases: string[];
}
