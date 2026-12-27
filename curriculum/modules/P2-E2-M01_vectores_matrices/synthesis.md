# `synthesis` — Defensa Feynman de `P2-E2-M01`

## 1. Explicación Feynman (120–200 palabras, sin mirar notas)
Explica qué significa `y = Wx + b` geométrica y computacionalmente (recuerda distinguir entre la proyección escalar de `x` sobre cada fila `w_i` escalada por `||w_i||` y el desplazamiento por `+ b`).

*(tu explicación aquí)*

## 2. Contraejemplo Resuelto
Responde con precisión:
- ¿Qué falla cuando multiplicas una matriz `W` (`2×3`) por un vector `x` (dimensión `2`), y qué error debe lanzar tu función en TS (`RangeError`) y en Python (`ValueError`)?
- ¿Por qué `AB ≠ BA` en general?

## 3. Preguntas para Defensa en *Modo Revisor Adversarial*
Pide al agente que te audite con 3 preguntas trampa (por ejemplo: incompatibilidad de dimensiones, matriz vacía `[]`, coste `O(m·k·n)` y localidad de caché *row-major*).

## 4. Checklist de Cierre
- [ ] `by_hand.md` resuelto y contrastado
- [ ] `npm run typecheck` y `npm run test:ts` en verde (`ai_assistance: "none"`)
- [ ] `npm run test:py` en verde (paridad `1e-6`, `ai_assistance: "none"`)
- [ ] `under_the_hood.md` con predicción + observación real (`Float64Array` + `dis`)
- [ ] Entradas `EV-###` registradas (`from_scratch` con `ai_assistance: "none"` y `synthesis` con `ai_assistance: "adversarial_review"` y `status: verified`)
- [ ] `progress/progress.yaml` actualizado (`completed_at`, `confidence_after`, `feynman_defense_evidence_id`, `next_review_at` a `+1` o `+3` días) y `memory/STUDENT_STATE.md` refrescado
