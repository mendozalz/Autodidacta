# Diagnóstico Sin Ego `E0` — `P4` Zona Limpia (`TypeScript estricto / JS`)

> **Reglas:** apaga el autocompletado de IA / Copilot. Resuelve en un editor plano o en papel y luego pide revisión en *Modo Revisor Adversarial*.
> **Objetivo:** decidir si tienes soltura TS/JS suficiente para usar `P2-E2-M01` como piloto directo o si conviene empezar por `P4-E1-M01`.

## Micro-kata 1 — Agrupar sin librerías
Escribe la firma con tipos genéricos estrictos (sin `any`) y la implementación de una función `groupBy<T, K extends PropertyKey>(items: readonly T[], keyFn: (item: T) => K): Partial<Record<K, T[]>>` (o usando `Map<K, T[]>` para seguridad total bajo `noUncheckedIndexedAccess: true`).

## Micro-kata 2 — Búsqueda binaria a mano
Escribe `binarySearch(sorted: readonly number[], target: number): number` que devuelva el índice o `-1`. Indica qué condición evita un bucle infinito o un *off-by-one*.

## Micro-kata 3 — Validación defensiva con `unknown`
Tienes una entrada `raw: unknown` que viene de `JSON.parse`. Escribe un *type guard* `isUser(x: unknown): x is { id: number; name: string }` que valide de forma segura sin hacer `as`.

## Preguntas Cortas (`under_the_hood`)
1. **IEEE 754:** ¿por qué `0.1 + 0.2 === 0.3` da `false` en JS y Python?
2. **Closures:** en un bucle con `var i` vs `let i` y un `setTimeout`, ¿qué imprime cada uno y por qué?
3. **Event loop:** entre una `Promise.resolve().then(...)` (*microtask*) y un `setTimeout(..., 0)` (*macrotask*), ¿cuál se ejecuta primero?
4. **Memoria:** ¿cuál es la diferencia práctica entre `number[]` y `Float64Array`?
