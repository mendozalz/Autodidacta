# GEMINI.md — Contexto y Reglas del Proyecto `Autodidacta`

> **Estado actual:** `Fase 1` — Semilla Operativa + Primer Corte Vertical (**ACTIVA**).

Este repositorio implementa un sistema personal de aprendizaje **"By Hand / Sin Cajas Negras"** para desarrollar capacidad de aprendizaje (`P0`), lógica formal (`P1`), matemática *by hand* (`P2`), razonamiento (`P3`), programación a mano (`P4`) e ingeniería inversa ética (`P5`).

## 1. Stack y Comandos de Verificación

- **Base principal:** **TypeScript estricto** (`strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true`, sin `any`) sobre fundamentos reales de JavaScript (Node 24).
- **Track especializado:** **Python 3.12** puro para Data Science, verificación numérica y bytecode (`dis`).
- **C mínimo (`E2`/`E3`):** `practice/c/` (reservado para `P4-E2-M03` y `P5-E3-M01`).

Comandos locales:
- `npm run typecheck` — `tsc --noEmit` (verifica `strict: true` y tipos reales).
- `npm run test:ts` — `node --test "practice/typescript/**/*.test.ts"`.
- `npm run test:py` — ejecuta todos los `practice/python_ds/**/test_*.py` vía `python3 -m unittest -v` (evaluación sin *short-circuit*, compatible con carpetas con guiones como `P2-E2-M01`).
- `npm run validate` — `python3 scripts/validate_system.py` (esquemas YAML, DAG, WIP y estructura).
- `npm run lab` — abre el MVP visual local **`lab-ui/`** (Vite + React + TS leyendo los YAML en vivo en `http://127.0.0.1:5173`).
- `npm run lab:build` — compila `lab-ui/` para verificar producción.

## 2. Convenciones Canónicas

- **Pilares:** `P0`–`P5` | **Etapas curriculares:** `E0`–`E3` | **Fases del sistema:** `Fase 0`–`Fase 3`.
- **IDs:** módulos `P[0-5]-E[0-3]-M[0-9]{2}`, recursos `RES-[0-9]{3}`, evidencias `EV-[0-9]{3}`.
- **Ciclo de módulo (claves exactas):** `by_hand`, `from_scratch`, `under_the_hood`, `synthesis`.
- **Límites WIP:** `active_wip_limit: 2` módulos principales en `in_progress` y máximo `5` ítems en `resources/inbox/` (excluyendo `README.md`).

## 3. Reglas de Consulta, Tutoría y Skills

1. **Arquitectura y relaciones del proyecto (Graphify primero):** si `graphify-out/graph.json` existe y la pregunta es sobre estructura, conexiones o ubicación en el repositorio, consulta primero `graphify-out/GRAPH_REPORT.md` o `graphify query "<pregunta>"`.
2. **Memoria viva:** al iniciar cualquier sesión de estudio, lee `memory/STUDENT_STATE.md` antes de proponer actividades.
3. **Regla siempre activa del Tutor Anti-Spoilers:** respeta estrictamente `.agents/rules/tutor-socratico.md` (**prohibido** dar soluciones completas en *Modo 2* antes del intento real del estudiante).
4. **Skills instaladas en `.agents/skills/` (carga bajo demanda):**
   - `sesion-estudio`: procedimiento completo de apertura, acompañamiento y cierre de una sesión de estudio.
   - `unslop-anything` (`erkamyaman/unslop-anything`, MIT): auditoría y tratamiento de UI/UX web y móvil (React Native / `lab-ui/` en `Fase 2`).
   - `unslop` (`heydamir/unslop`, Damir Sokolovsky, CC-BY-4.0): redline visual y dirección de diseño para evitar estética genérica generada por IA en `lab-ui/` (`Fase 2`).

## 4. Marco Ético (`P5`)

Ingeniería inversa exclusivamente defensiva y educativa sobre código/binarios propios, open-source, retos autorizados (en VM/Docker aislado en `L4`) y tráfico local propio. Nunca eludir controles de acceso, licencias o DRM.
