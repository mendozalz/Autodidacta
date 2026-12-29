import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  canAccessNegated,
  implies,
  contrapositive,
  everyUserHasActiveSession,
  negatedEveryUserHasActiveSession,
  describeValue,
  type UserSession,
} from "./logic.ts";

describe("P1-E1-M01 — Lógica formal en TypeScript estricto", () => {
  it("canAccessNegated coincide con !(estaAutenticado && (esAdmin || tienePermiso)) en las 8 combinaciones", () => {
    for (const estaAutenticado of [false, true]) {
      for (const esAdmin of [false, true]) {
        for (const tienePermiso of [false, true]) {
          const expected = !(estaAutenticado && (esAdmin || tienePermiso));
          assert.equal(
            canAccessNegated({ estaAutenticado, esAdmin, tienePermiso }),
            expected,
            `Falló para (${estaAutenticado}, ${esAdmin}, ${tienePermiso})`,
          );
        }
      }
    }
  });

  it("implies coincide con la tabla de verdad de A -> B", () => {
    assert.equal(implies(true, true), true);
    assert.equal(implies(true, false), false);
    assert.equal(implies(false, true), true);
    assert.equal(implies(false, false), true);
  });

  it("contrapositive es equivalente a implies en las 4 combinaciones", () => {
    for (const a of [false, true]) {
      for (const b of [false, true]) {
        assert.equal(contrapositive(a, b), implies(a, b));
      }
    }
  });

  it("everyUserHasActiveSession y su negación exacta cumplen dualidad ∀ / ∃", () => {
    const cases: readonly (readonly UserSession[])[] = [
      [],
      [{ name: "Ana", activeSessions: 2 }, { name: "Luis", activeSessions: 1 }],
      [{ name: "Ana", activeSessions: 2 }, { name: "Luis", activeSessions: 0 }],
      [{ name: "Mara", activeSessions: 0 }],
    ];

    for (const users of cases) {
      const allActive = everyUserHasActiveSession(users);
      const existsInactive = negatedEveryUserHasActiveSession(users);
      assert.equal(existsInactive, !allActive, `Dualidad rota para ${JSON.stringify(users)}`);
    }

    assert.equal(everyUserHasActiveSession([]), true);
    assert.equal(negatedEveryUserHasActiveSession([]), false);
    assert.equal(everyUserHasActiveSession(cases[2]!), false);
    assert.equal(negatedEveryUserHasActiveSession(cases[2]!), true);
  });

  it("describeValue estrecha string | number | boolean correctamente", () => {
    assert.equal(describeValue("hola"), "texto:4");
    assert.equal(describeValue(42), "numero:42");
    assert.equal(describeValue(true), "booleano:V");
    assert.equal(describeValue(false), "booleano:F");
  });
});
