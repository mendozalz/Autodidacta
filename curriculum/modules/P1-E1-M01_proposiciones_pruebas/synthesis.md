# `synthesis` — Defensa Feynman de `P1-E1-M01`

## 1. Explicación Feynman (120–180 palabras, sin mirar notas)
Explica con tus propias palabras y con 1 ejemplo real de programación:
- Cómo negar condiciones con `&&` y `||` (De Morgan) sin equivocarte.
- Por qué el contrapositivo siempre vale lo mismo que `A → B` pero el recíproco no.
- Qué relación existe entre `∀`/`∃` y `.every()`/`.some()`.

*(tu explicación aquí)*

## 2. Contraejemplo Resuelto
- ¿Por qué `!(A && B)` no equivale a `!A && !B`? Da la fila concreta que lo rompe.
- ¿Qué ocurre con una lista vacía `[]` al evaluar "todo usuario tiene al menos una sesión activa"?

## 3. Checklist de Cierre
- [ ] Ejercicios de `by_hand.md` / `lab-ui/` completados (De Morgan, implicación, cuantificadores)
- [ ] `npm run typecheck` en verde y `node --test practice/typescript/P1-E1-M01/logic.test.ts` en verde (`ai_assistance: "none"`)
- [ ] `under_the_hood.md` con predicción + observación real
- [ ] Entradas `EV-###` registradas (`from_scratch` con `ai_assistance: "none"` y `synthesis` con `ai_assistance: "adversarial_review"`, `status: verified`)
- [ ] `progress/progress.yaml` actualizado (`P1-E1-M01` → `verified`, `next_review_at` a `+1` o `+3` días) y `memory/STUDENT_STATE.md` refrescado
