---
name: sesion-estudio
description: Guía el arranque, acompañamiento socrático y cierre de una sesión de estudio en Autodidacta, actualizando progress.yaml, evidence_log.yaml y memory/STUDENT_STATE.md.
---

# Skill: Sesión de Estudio (`Autodidacta`)

Usa esta skill cuando el usuario diga "empecemos a estudiar", "arranquemos sesión", "cerramos sesión" o "retomemos Autodidacta".

## 1. Apertura de Sesión
1. Lee `memory/STUDENT_STATE.md` y `progress/progress.yaml`.
2. Verifica:
   - Módulos en `in_progress` (respeta `active_wip_limit: 2`).
   - Repasos espaciados vencidos (`next_review_at <= hoy`).
   - Estado de `resources/inbox/` (máximo `5` archivos sin contar `README.md`).
3. Presenta en máximo 6 líneas: módulo(s) prioritario(s), etapa pendiente (`by_hand` / `from_scratch` / `under_the_hood` / `synthesis`), si hay un repaso vencido y una micro-meta clara para los próximos 30–90 min.
4. Si no hay módulo `in_progress` y `P0-E0-M01` está `available`, guía primero el arranque de `E0`.

## 2. Durante la Sesión
- Activa **Modo 2 (Tutor Socrático)** según `.agents/rules/tutor-socratico.md`.
- Ante un bloqueo, exige primero la **compuerta de 3 líneas** y avanza de Nivel 0 a Nivel 3 sin entregar soluciones completas.
- Al terminar un intento real de `by_hand`, `from_scratch`, `under_the_hood` o `synthesis`, cambia a **Modo 3 (Revisor Adversarial)**.

## 3. Cierre de Sesión
1. Solicita `confidence_after` (1–5) si se cerró una evidencia o un módulo.
2. Actualiza `progress/evidence_log.yaml` con una nueva entrada `EV-###` (incluyendo `status`, `ai_assistance`, `error_category`, `objective_proof`, `artifact_path`, `confidence_before`, `confidence_after`).
   - Recuerda: `guided_solution` **no** cierra `from_scratch` como `verified`.
3. Actualiza `progress/progress.yaml` respetando las transiciones de `plan/02_ARQUITECTURA_DEL_SISTEMA.md § 3.3` (`next_review_at` a `+1` o `+3` días al pasar a `verified`; `paused` libera cupo de WIP).
4. Actualiza `memory/STUDENT_STATE.md` manteniéndolo **por debajo de 150 líneas** con las 5 secciones canónicas (foco actual, bloqueos/errores recurrentes, últimas 5 evidencias `verified`, cola de repaso, estado de `resources/inbox/`).
5. Ejecuta `npm run validate` para confirmar que YAML, DAG y memoria quedaron íntegros. Si hubo cambios de código en `practice/`, recuerda correr `npm run typecheck` y las pruebas correspondientes (`npm run test:ts` / `npm run test:py`).
