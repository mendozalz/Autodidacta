declare module "virtual:autodidacta-data" {
  export interface Pillar {
    id: string;
    name: string;
  }

  export interface CurriculumStage {
    id: string;
    name: string;
  }

  export type LessonBriefData = import("./data/lessonBrief.ts").LessonBriefFields;

  export interface ModuleDef {
    id: string;
    title: string;
    pillar: string;
    curriculum_stage: string;
    prerequisites: string[];
    optional_prerequisites?: string[];
    estimated_hours: number;
    content_ready: boolean;
    tags: string[];
    resources: string[];
    lesson_brief?: LessonBriefData;
  }

  export interface ModuleProgress {
    status: "locked" | "available" | "in_progress" | "paused" | "verified" | "mastered";
    waived_via_e0: boolean;
    started_at: string | null;
    completed_at: string | null;
    stages_completed: {
      by_hand: boolean;
      from_scratch: boolean;
      under_the_hood: boolean;
      synthesis: boolean;
    };
    confidence_before: number | null;
    confidence_after: number | null;
    review_schedule: {
      interval_days: number | null;
      next_review_at: string | null;
      review_count: number;
    };
    notes: string;
  }

  export interface EvidenceEntry {
    id: string;
    date: string;
    module_id: string;
    stage: string;
    status: "draft" | "verified" | "superseded";
    ai_assistance: string;
    objective_proof: string;
    error_category: string | null;
    friction_or_bug_found: string;
    takeaway: string;
    confidence_before: number | null;
    confidence_after: number | null;
  }

  export interface ResourceItem {
    id: string;
    title: string;
    type: string;
    url: string;
    author: string;
    status: string;
    pillars: string[];
    mapped_modules: string[];
    cost: string;
    time_estimate_min?: number;
  }

  export interface RepoData {
    curriculum: {
      pillars: Pillar[];
      curriculum_stages: CurriculumStage[];
      modules: ModuleDef[];
    };
    progress: {
      student_profile: {
        pace_mode: string;
        primary_language: string;
        data_science_language: string;
      };
      active_wip_limit: number;
      modules: Record<string, ModuleProgress>;
    };
    evidence: {
      entries: EvidenceEntry[];
    };
    resources: ResourceItem[];
    inboxCount: number;
  }

  export const repoData: RepoData;
}
