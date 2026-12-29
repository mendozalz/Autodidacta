import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import yaml from "js-yaml";
import {
  isSafeHttpsUrl,
  resolveLessonBrief,
  type BriefModuleRef,
  type BriefResourceRef,
} from "../src/data/lessonBrief.ts";

const LAB_UI_ROOT = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(LAB_UI_ROOT, "..");

describe("resolveLessonBrief", () => {
  const sampleModules: readonly BriefModuleRef[] = [
    {
      id: "MOD-1",
      lesson_brief: {
        overview: "Resumen breve",
        learning_outcomes: ["Resultado 1"],
        real_world_applications: ["Caso real 1"],
        careers: ["Backend"],
        contrast_resources: ["RES-002", "RES-001", "RES-002", "RES-INSECURE", "RES-MISSING"],
        production_trap: "Trampa real",
        mastery_signal: "Señal de dominio",
      },
    },
    {
      id: "MOD-EMPTY",
      lesson_brief: {
        overview: "Resumen",
        learning_outcomes: ["R1"],
        real_world_applications: ["C1"],
        careers: ["Backend"],
        contrast_resources: [],
        production_trap: "T1",
        mastery_signal: "S1",
      },
    },
    { id: "MOD-2" },
  ];

  const sampleResources: readonly BriefResourceRef[] = [
    {
      id: "RES-001",
      title: "Recurso uno",
      type: "interactive",
      url: "https://example.com/1",
      author: "Autor 1",
      cost: "free",
    },
    {
      id: "RES-002",
      title: "Recurso dos",
      type: "video",
      url: "https://example.com/2",
      author: "Autor 2",
      cost: "free",
    },
    {
      id: "RES-INSECURE",
      title: "Recurso inseguro",
      type: "article",
      url: "javascript:alert(1)",
      author: "X",
      cost: "free",
    },
  ];

  it("resolves contrast resources preserving order, deduplicating IDs, and filtering unsafe URLs", () => {
    const resolved = resolveLessonBrief("MOD-1", sampleModules, sampleResources);
    assert.ok(resolved);
    assert.equal(resolved.brief.overview, "Resumen breve");
    assert.deepEqual(
      resolved.contrastResources.map((r) => r.id),
      ["RES-002", "RES-001"],
    );
  });

  it("handles empty contrast_resources and missing modules cleanly", () => {
    const empty = resolveLessonBrief("MOD-EMPTY", sampleModules, sampleResources);
    assert.ok(empty);
    assert.deepEqual(empty.contrastResources, []);
    assert.equal(resolveLessonBrief("MOD-2", sampleModules, sampleResources), null);
    assert.equal(resolveLessonBrief("NOPE", sampleModules, sampleResources), null);
  });

  it("validates HTTPS URLs strictly", () => {
    assert.equal(isSafeHttpsUrl("https://example.com/path"), true);
    assert.equal(isSafeHttpsUrl("https://"), false);
    assert.equal(isSafeHttpsUrl("http://example.com"), false);
    assert.equal(isSafeHttpsUrl("javascript:alert(1)"), false);
  });
});

describe("curriculum.yaml lesson_brief parity", () => {
  it("validates all catalog URLs and every module defining lesson_brief", () => {
    const curriculumRaw = fs.readFileSync(
      path.join(REPO_ROOT, "curriculum/curriculum.yaml"),
      "utf8",
    );
    const curriculum = yaml.load(curriculumRaw) as {
      modules: Array<BriefModuleRef & { resources: string[] }>;
    };

    const catalogDir = path.join(REPO_ROOT, "resources/catalog");
    const resources = fs
      .readdirSync(catalogDir)
      .filter((name) => name.endsWith(".yaml"))
      .map(
        (name) =>
          yaml.load(
            fs.readFileSync(path.join(catalogDir, name), "utf8"),
          ) as BriefResourceRef & { status: string },
      );

    const statusById = new Map(resources.map((r) => [r.id, r.status]));
    for (const res of resources) {
      assert.equal(isSafeHttpsUrl(res.url), true, `invalid https url on ${res.id}: ${res.url}`);
    }

    const withBrief = curriculum.modules.filter((m) => Boolean(m.lesson_brief));
    for (const requiredId of ["P0-E0-M01", "P1-E1-M01", "P2-E2-M01"]) {
      assert.ok(
        withBrief.some((m) => m.id === requiredId),
        `missing lesson_brief for ${requiredId}`,
      );
    }

    for (const mod of withBrief) {
      const resolved = resolveLessonBrief(mod.id, curriculum.modules, resources);
      assert.ok(resolved, `could not resolve lesson_brief for ${mod.id}`);
      const { brief, contrastResources } = resolved;
      assert.ok(brief.overview.trim().length > 0);
      assert.ok(brief.production_trap.trim().length > 0);
      assert.ok(brief.mastery_signal.trim().length > 0);

      for (const [label, list] of [
        ["learning_outcomes", brief.learning_outcomes],
        ["real_world_applications", brief.real_world_applications],
        ["careers", brief.careers],
        ["contrast_resources", brief.contrast_resources],
      ] as const) {
        assert.ok(list.length >= 1, `${mod.id}.${label} empty`);
        assert.equal(new Set(list).size, list.length, `${mod.id}.${label} has duplicates`);
        for (const item of list) {
          assert.ok(item.trim().length > 0, `${mod.id}.${label} has blank item`);
        }
      }

      const modResSet = new Set(mod.resources);
      assert.equal(
        contrastResources.length,
        brief.contrast_resources.length,
        `unresolved contrast resource in ${mod.id}`,
      );
      for (const rid of brief.contrast_resources) {
        assert.ok(modResSet.has(rid), `${mod.id}.contrast_resources ${rid} missing from resources`);
        const st = statusById.get(rid);
        assert.ok(
          st !== "archived" && st !== "inbox",
          `${mod.id}.contrast_resources ${rid} has invalid status ${st}`,
        );
      }
    }
  });
});
