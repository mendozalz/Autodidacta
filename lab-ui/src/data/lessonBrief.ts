export interface LessonBriefFields {
  readonly overview: string;
  readonly learning_outcomes: readonly string[];
  readonly real_world_applications: readonly string[];
  readonly careers: readonly string[];
  readonly contrast_resources: readonly string[];
  readonly production_trap: string;
  readonly mastery_signal: string;
}

export interface BriefModuleRef {
  readonly id: string;
  readonly lesson_brief?: LessonBriefFields;
}

export interface BriefResourceRef {
  readonly id: string;
  readonly title: string;
  readonly type: string;
  readonly url: string;
  readonly author: string;
  readonly cost: string;
  readonly time_estimate_min?: number;
}

export interface ResolvedLessonBrief {
  readonly brief: LessonBriefFields;
  readonly contrastResources: readonly BriefResourceRef[];
}

export function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function resolveLessonBrief(
  moduleId: string,
  modules: readonly BriefModuleRef[],
  resources: readonly BriefResourceRef[],
): ResolvedLessonBrief | null {
  const mod = modules.find((item) => item.id === moduleId);
  if (!mod || !mod.lesson_brief) return null;

  const byId = new Map<string, BriefResourceRef>();
  for (const res of resources) {
    byId.set(res.id, res);
  }

  const seen = new Set<string>();
  const contrastResources: BriefResourceRef[] = [];
  for (const rid of mod.lesson_brief.contrast_resources) {
    if (seen.has(rid)) continue;
    const found = byId.get(rid);
    if (found && isSafeHttpsUrl(found.url)) {
      seen.add(rid);
      contrastResources.push(found);
    }
  }

  return {
    brief: mod.lesson_brief,
    contrastResources,
  };
}
