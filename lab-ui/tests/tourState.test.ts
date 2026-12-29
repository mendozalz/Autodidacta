import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { TOUR_STEPS, TOUR_STORAGE_KEY } from "../src/data/tourSteps.ts";
import {
  clampTourStep,
  isTourOffTarget,
  readTourCompleted,
  writeTourCompleted,
  type StorageLike,
} from "../src/data/tourState.ts";

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

function createThrowingStorage(): StorageLike {
  return {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("QuotaExceededError");
    },
    removeItem() {
      throw new Error("SecurityError");
    },
  };
}

describe("tourState persistence helpers", () => {
  it("reads, writes, and clears completion state using StorageLike", () => {
    const storage = createMemoryStorage();
    assert.equal(readTourCompleted(storage), false);

    writeTourCompleted(true, storage);
    assert.equal(storage.getItem(TOUR_STORAGE_KEY), "1");
    assert.equal(readTourCompleted(storage), true);

    writeTourCompleted(false, storage);
    assert.equal(storage.getItem(TOUR_STORAGE_KEY), null);
    assert.equal(readTourCompleted(storage), false);

    for (const nonOne of ["0", "true", ""]) {
      storage.setItem(TOUR_STORAGE_KEY, nonOne);
      assert.equal(readTourCompleted(storage), false);
    }
  });

  it("fails safely when storage is null or throws errors", () => {
    assert.equal(readTourCompleted(null), false);
    assert.doesNotThrow(() => writeTourCompleted(true, null));
    assert.doesNotThrow(() => writeTourCompleted(false, null));

    const broken = createThrowingStorage();
    assert.equal(readTourCompleted(broken), false);
    assert.doesNotThrow(() => writeTourCompleted(true, broken));
    assert.doesNotThrow(() => writeTourCompleted(false, broken));
  });
});

describe("tourState navigation helpers", () => {
  it("clamps tour indices safely including NaN, Infinity, and empty totals", () => {
    assert.equal(clampTourStep(-3, 5), 0);
    assert.equal(clampTourStep(0, 5), 0);
    assert.equal(clampTourStep(2, 5), 2);
    assert.equal(clampTourStep(99, 5), 4);
    assert.equal(clampTourStep(Number.NaN, 5), 0);
    assert.equal(clampTourStep(Number.POSITIVE_INFINITY, 5), 0);
    assert.equal(clampTourStep(2, 0), 0);
    assert.equal(clampTourStep(-1, -2), 0);
  });

  it("detects when the user navigated away from the active tour target", () => {
    const navStep = TOUR_STEPS.find((s) => s.id === "nav");
    const notationStep = TOUR_STEPS.find((s) => s.id === "notation");
    const logicStep = TOUR_STEPS.find((s) => s.id === "demorgan");
    const matrixStep = TOUR_STEPS.find((s) => s.id === "matrix");
    assert.ok(navStep);
    assert.ok(notationStep);
    assert.ok(logicStep);
    assert.ok(matrixStep);

    // Sidebar is visible everywhere.
    assert.equal(isTourOffTarget(navStep, "logic", "implication"), false);
    assert.equal(isTourOffTarget(navStep, "matrix", "demorgan"), false);
    assert.equal(isTourOffTarget(navStep, "roadmap", "code"), false);

    // Notation switcher is visible on all logic tabs, off-target on other views.
    assert.equal(isTourOffTarget(notationStep, "logic", "implication"), false);
    assert.equal(isTourOffTarget(notationStep, "logic", "code"), false);
    assert.equal(isTourOffTarget(notationStep, "matrix", "demorgan"), true);

    assert.equal(isTourOffTarget(logicStep, "logic", "demorgan"), false);
    assert.equal(isTourOffTarget(logicStep, "logic", "implication"), true);
    assert.equal(isTourOffTarget(logicStep, "matrix", "demorgan"), true);

    assert.equal(isTourOffTarget(matrixStep, "matrix", "demorgan"), false);
    assert.equal(isTourOffTarget(matrixStep, "matrix", "code"), false);
    assert.equal(isTourOffTarget(matrixStep, "roadmap", "demorgan"), true);
  });
});
