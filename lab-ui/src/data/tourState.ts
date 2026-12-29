import type { LogicTab } from "./logicNotations.ts";
import { TOUR_STORAGE_KEY, type TourStep, type ViewId } from "./tourSteps.ts";

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function resolveStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) return storage;
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readTourCompleted(storage?: StorageLike | null): boolean {
  const target = resolveStorage(storage);
  if (!target) return false;
  try {
    return target.getItem(TOUR_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeTourCompleted(
  completed: boolean,
  storage?: StorageLike | null,
): void {
  const target = resolveStorage(storage);
  if (!target) return;
  try {
    if (completed) {
      target.setItem(TOUR_STORAGE_KEY, "1");
    } else {
      target.removeItem(TOUR_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota or privacy-mode restrictions.
  }
}

export function clampTourStep(index: number, total: number): number {
  if (!Number.isFinite(index) || total <= 0) return 0;
  return Math.min(Math.max(Math.trunc(index), 0), total - 1);
}

export function isTourOffTarget(
  step: TourStep,
  currentView: ViewId,
  currentLogicTab: LogicTab,
): boolean {
  if (step.matchAnyView) return false;
  if (currentView !== step.view) return true;
  if (step.logicTab !== undefined && currentLogicTab !== step.logicTab) {
    return true;
  }
  return false;
}
