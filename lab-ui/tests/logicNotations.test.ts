import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  LOGIC_NOTATIONS,
  LOGIC_REFERENCES,
  MATRIX_REFERENCES,
  NOTATION_ORDER,
  evalAccessExpanded,
  evalAccessOriginal,
  evalAllActive,
  evalAnyInactive,
  evalContrapositive,
  evalConverse,
  evalDeMorganAnd,
  evalDeMorganDisjunction,
  evalDeMorganTrap,
  evalImplies,
  formatBool,
} from "../src/data/logicNotations.ts";
import { TOUR_STEPS } from "../src/data/tourSteps.ts";

const LAB_UI_ROOT = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(LAB_UI_ROOT, "..");

describe("LOGIC_NOTATIONS metadata", () => {
  it("exposes exactly the four planned notations in order", () => {
    assert.deepEqual(NOTATION_ORDER, [
      "formal",
      "typescript",
      "python",
      "blood",
    ]);
  });

  it("populates non-empty labels, operators, and distinct boolean tokens", () => {
    for (const id of NOTATION_ORDER) {
      const notation = LOGIC_NOTATIONS[id];
      assert.equal(notation.id, id);
      assert.ok(notation.label.trim().length > 0);
      assert.ok(notation.shortLabel.trim().length > 0);
      assert.ok(notation.statusNote.trim().length > 0);
      assert.ok(notation.boolTrue.trim().length > 0);
      assert.ok(notation.boolFalse.trim().length > 0);
      assert.notEqual(notation.boolTrue, notation.boolFalse);
      assert.ok(notation.deMorganLeft.trim().length > 0);
      assert.ok(notation.deMorganRight.trim().length > 0);
      assert.ok(notation.deMorganTrap.trim().length > 0);
      assert.ok(notation.accessOriginal.trim().length > 0);
      assert.ok(notation.accessExpanded.trim().length > 0);
      assert.ok(notation.implication.trim().length > 0);
      assert.ok(notation.contrapositive.trim().length > 0);
      assert.ok(notation.converse.trim().length > 0);
      assert.ok(notation.quantAll.trim().length > 0);
      assert.ok(notation.quantSome.trim().length > 0);
      assert.ok(notation.codeTitle.trim().length > 0);
      assert.ok(notation.codeDesc.trim().length > 0);
      assert.ok(notation.codeStub.trim().length > 0);
      assert.ok(notation.codeCommands.length >= 1);
      assert.equal(formatBool(true, notation), notation.boolTrue);
      assert.equal(formatBool(false, notation), notation.boolFalse);
    }
  });

  it("marks only blood as pre-alpha and keeps Blood framing accurate", () => {
    assert.equal(LOGIC_NOTATIONS.formal.isPreAlpha, false);
    assert.equal(LOGIC_NOTATIONS.typescript.isPreAlpha, false);
    assert.equal(LOGIC_NOTATIONS.python.isPreAlpha, false);
    assert.equal(LOGIC_NOTATIONS.blood.isPreAlpha, true);
    assert.notEqual(LOGIC_NOTATIONS.blood.framingMotivationCode, "fn -> bool");
  });

  it("keeps implication headers and code stubs free of implementation spoilers", () => {
    const forbiddenStubPatterns = [
      /return\s+!/,
      /return\s+not\b/,
      /=>\s*!/,
      /\.every\(/,
      /\.some\(/,
    ];
    const forbiddenImplicationPatterns = [
      /!\s*[aAbB]\s*\|\|\s*[aAbB]/,
      /[bB]\s*\|\|\s*!\s*[aA]/,
      /\(\s*not\s+[aAbB]\s*\)\s+or\s+[aAbB]/,
      /[bB]\s+or\s+\(\s*not\s+[aA]\s*\)/,
    ];

    for (const id of NOTATION_ORDER) {
      const n = LOGIC_NOTATIONS[id];
      for (const re of forbiddenStubPatterns) {
        assert.equal(re.test(n.codeStub), false, `spoiler in ${id}.codeStub: ${re}`);
      }
      for (const field of [n.implication, n.contrapositive, n.converse]) {
        for (const re of forbiddenImplicationPatterns) {
          assert.equal(re.test(field), false, `spoiler in ${id} implication header: ${field}`);
        }
      }
      assert.equal(n.quantAll.includes(".every("), false, `spoiler in ${id}.quantAll`);
      assert.equal(n.quantSome.includes(".some("), false, `spoiler in ${id}.quantSome`);
      assert.equal(n.quantAll.includes("all("), false, `spoiler in ${id}.quantAll`);
      assert.equal(n.quantSome.includes("any("), false, `spoiler in ${id}.quantSome`);
      assert.equal(
        n.quantNegationNote.includes(".every("),
        false,
        `spoiler in ${id}.quantNegationNote`,
      );
      assert.equal(
        n.quantNegationNote.includes(".some("),
        false,
        `spoiler in ${id}.quantNegationNote`,
      );
      assert.equal(
        n.quantNegationNote.includes("all("),
        false,
        `spoiler in ${id}.quantNegationNote`,
      );
      assert.equal(
        n.quantNegationNote.includes("any("),
        false,
        `spoiler in ${id}.quantNegationNote`,
      );
    }
  });

  it("matches practice/typescript/P1-E1-M01/logic.ts and practice/python_ds/P1-E1-M01/logic.py contracts", () => {
    const practiceTsPath = path.join(
      REPO_ROOT,
      "practice/typescript/P1-E1-M01/logic.ts",
    );
    const practiceTsSource = fs.readFileSync(practiceTsPath, "utf8");
    assert.ok(practiceTsSource.includes("activeSessions: number"));
    assert.ok(LOGIC_NOTATIONS.typescript.codeStub.includes("activeSessions: number"));
    assert.ok(LOGIC_NOTATIONS.typescript.quantAll.includes("activeSessions"));
    assert.ok(LOGIC_NOTATIONS.typescript.quantSome.includes("activeSessions"));
    assert.ok(LOGIC_NOTATIONS.typescript.codeStub.includes("interface UserSession"));
    assert.ok(LOGIC_NOTATIONS.typescript.codeStub.includes("export declare function"));

    const practicePyPath = path.join(
      REPO_ROOT,
      "practice/python_ds/P1-E1-M01/logic.py",
    );
    const practicePySource = fs.readFileSync(practicePyPath, "utf8");
    assert.ok(practicePySource.includes("class AccessInput"));
    assert.ok(practicePySource.includes("class UserSession"));
    assert.ok(practicePySource.includes("active_sessions: int"));
    assert.ok(practicePySource.includes("def describe_value("));
    assert.ok(practicePySource.includes("raise NotImplementedError("));
    assert.equal(practicePySource.includes("return "), false);

    assert.equal(/\binput\s*:/.test(LOGIC_NOTATIONS.python.codeStub), false);
    assert.ok(LOGIC_NOTATIONS.python.codeStub.includes("Sequence[UserSession]"));
    assert.ok(LOGIC_NOTATIONS.python.codeStub.includes("describe_value"));
    assert.ok(LOGIC_NOTATIONS.python.codeStub.includes("PEP 285"));

    assert.ok(LOGIC_NOTATIONS.blood.codeStub.includes("service LogicContracts"));
    assert.ok(LOGIC_NOTATIONS.blood.codeStub.includes("pub struct UserSession"));
    assert.ok(LOGIC_NOTATIONS.blood.codeStub.includes("name: str"));
    assert.ok(LOGIC_NOTATIONS.blood.codeStub.includes("active_sessions: u64"));
  });

  it("includes HTTPS primary/academic references with scope descriptions", () => {
    for (const list of [LOGIC_REFERENCES, MATRIX_REFERENCES]) {
      assert.ok(list.length >= 2);
      const ids = new Set<string>();
      for (const ref of list) {
        assert.ok(ref.id.trim().length > 0);
        assert.equal(ids.has(ref.id), false, `duplicate ref id: ${ref.id}`);
        ids.add(ref.id);
        assert.ok(ref.title.trim().length > 0);
        assert.ok(ref.source.trim().length > 0);
        assert.ok(ref.scope.trim().length > 0);
        assert.ok(ref.url.startsWith("https://"), `non-https url: ${ref.url}`);
      }
    }
  });
});

describe("Boolean evaluators", () => {
  it("verifies De Morgan equivalence and common trap counterexamples", () => {
    const pairs: readonly [boolean, boolean][] = [
      [true, true],
      [true, false],
      [false, true],
      [false, false],
    ];
    for (const [a, b] of pairs) {
      assert.equal(evalDeMorganAnd(a, b), evalDeMorganDisjunction(a, b));
    }
    assert.notEqual(evalDeMorganTrap(true, false), evalDeMorganAnd(true, false));
    assert.notEqual(evalDeMorganTrap(false, true), evalDeMorganAnd(false, true));
  });

  it("verifies 3-variable access rule equivalence across all 8 combinations", () => {
    const bools = [false, true];
    for (const auth of bools) {
      for (const isAdmin of bools) {
        for (const hasPerm of bools) {
          assert.equal(
            evalAccessOriginal(auth, isAdmin, hasPerm),
            evalAccessExpanded(auth, isAdmin, hasPerm),
          );
        }
      }
    }
  });

  it("verifies implication equals contrapositive and differs from converse", () => {
    const pairs: readonly [boolean, boolean][] = [
      [true, true],
      [true, false],
      [false, true],
      [false, false],
    ];
    for (const [a, b] of pairs) {
      assert.equal(evalImplies(a, b), evalContrapositive(a, b));
    }
    assert.notEqual(evalConverse(true, false), evalImplies(true, false));
    assert.notEqual(evalConverse(false, true), evalImplies(false, true));
  });

  it("verifies quantifier duality including empty, negative, fractional, and NaN cases", () => {
    const cases: readonly (readonly number[])[] = [
      [],
      [1],
      [0],
      [-1],
      [0.5],
      [Number.NaN],
      [2, 1, 1, 2],
      [2, 0, 1, 2],
      [2, -3, 1],
      [2, Number.NaN, 1],
      [0, 0],
    ];
    for (const sessions of cases) {
      assert.equal(!evalAllActive(sessions), evalAnyInactive(sessions));
    }
    assert.equal(evalAllActive([]), true);
    assert.equal(evalAnyInactive([]), false);
    assert.equal(evalAllActive([-1]), false);
    assert.equal(evalAnyInactive([-1]), true);
    assert.equal(evalAllActive([Number.NaN]), false);
    assert.equal(evalAnyInactive([Number.NaN]), true);
  });
});

describe("TOUR_STEPS integrity", () => {
  it("contains unique step IDs, unique targets, valid mappings, and existing data-tour attributes", () => {
    const ids = new Set<string>();
    const targets = new Set<string>();
    const validViews = new Set(["logic", "matrix", "roadmap"]);
    const validTabs = new Set(["demorgan", "implication", "quantifiers", "code"]);

    const componentsDir = path.join(LAB_UI_ROOT, "src/components");
    const componentSource = fs
      .readdirSync(componentsDir)
      .filter((name) => name.endsWith(".tsx"))
      .map((name) => fs.readFileSync(path.join(componentsDir, name), "utf8"))
      .join("\n");

    assert.ok(TOUR_STEPS.length >= 4);
    for (const step of TOUR_STEPS) {
      assert.ok(step.id.trim().length > 0);
      assert.ok(step.targetId.trim().length > 0);
      assert.ok(step.title.trim().length > 0);
      assert.ok(step.body.trim().length > 0);
      assert.ok(step.microAction.trim().length > 0);
      assert.equal(ids.has(step.id), false, `duplicate id: ${step.id}`);
      assert.equal(
        targets.has(step.targetId),
        false,
        `duplicate targetId: ${step.targetId}`,
      );
      ids.add(step.id);
      targets.add(step.targetId);
      assert.equal(validViews.has(step.view), true);
      if (step.view === "logic" && step.logicTab !== undefined) {
        assert.ok(validTabs.has(step.logicTab));
      }
      assert.ok(
        componentSource.includes(`data-tour="${step.targetId}"`),
        `missing data-tour="${step.targetId}" in src/components/`,
      );
    }
  });
});
