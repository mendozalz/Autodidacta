# 02 — Arquitectura del Sistema (`Content-as-Code`)

Este documento define **cómo se organizará técnicamente** el proyecto para que pueda crecer de forma ordenada desde un repositorio simple en `Fase 1` hasta un laboratorio interactivo local en `Fase 2` y sandboxes aislados en `Fase 3`, **sin reescribir el contenido ni caer en sobreingeniería temprana**.

---

## 1. Filosofía: Content-as-Code (y por qué NO construir un LMS aún)

La trampa más común al armar un sistema autodidacta es pasar 3 meses construyendo una app web preciosa con autenticación, base de datos y dashboards — y estudiar **0 horas**.

Por eso **Autodidacta** separa los datos (el currículo, los recursos, el progreso y las evidencias) de la interfaz:

- **Fuente única de verdad:** archivos de texto plano (`Markdown` + `YAML`) versionados en Git, legibles tanto por humanos como por la IA y por cualquier futura interfaz web.
- **`Fase 1` sin build steps innecesarios:** editar un `.md` o `.yaml`, correr `tsc --noEmit` (con `tsconfig.json` `strict: true`) + `node --test` (TS nativo en Node ≥23.6 o `--experimental-strip-types` en Node 22.6+, porque el *type stripping* de Node no valida tipos ni `any`; también vale JS `.mjs`/`vitest`) y `unittest` (compatible con `pytest`) en el track Python DS, y escribir en papel ya entrega el 90% del valor pedagógico.
- **`Fase 2` sin migración de contenido:** la futura app web local simplemente **consume los mismos manifiestos YAML y archivos Markdown** creados en `Fase 1`.

---

## 2. Árbol Futuro Propuesto del Repositorio

> [!IMPORTANT]
> **Actualización `Fase 1`:** los archivos marcados `[Fase 0]` y `[Fase 1]` ya existen en el repositorio (junto con `package.json`, `tsconfig.json`, `.graphifyignore`, `graphify-out/`, `scripts/validate_system.py` y las skills externas `unslop` y `unslop-anything` en `.agents/skills/`). Las carpetas `[Fase 2]` y `[Fase 3]` siguen pendientes hasta superar las compuertas de salida.

```text
Autodidacta/
├── README.md                          # [Fase 0] Entrada principal y estado
├── plan/                              # [Fase 0] Documentación maestra de planificación
│   ├── 01_RUTA_DE_APRENDIZAJE.md
│   ├── 02_ARQUITECTURA_DEL_SISTEMA.md
│   ├── 03_METODOLOGIA_Y_CO_CREACION.md
│   ├── 04_HOJA_DE_RUTA_Y_PRIMER_CORTE.md
│   └── 05_TUTOR_IA_Y_MEMORIA_GITHUB.md
│
├── GEMINI.md                          # [Fase 1] Reglas siempre activas del proyecto (Antigravity)
├── .agents/                           # [Fase 1] Reglas y skills del Tutor Socrático + UI/UX
│   ├── rules/tutor-socratico.md
│   └── skills/
│       ├── sesion-estudio/SKILL.md
│       ├── unslop-anything/           # Externa (erkamyaman/unslop-anything) — ignorada por Graphify
│       └── unslop/                    # Externa (heydamir/unslop, CC-BY-4.0) — ignorada por Graphify
│
├── graphify-out/                      # [Fase 1] Grafo de conocimiento del proyecto (Graphify)
├── scripts/validate_system.py         # [Fase 1] Validador de esquemas YAML, DAG, WIP y memoria
│
├── memory/                            # [Fase 1] Memoria compacta auto-generada desde progress/
│   └── STUDENT_STATE.md               # (<150 líneas) inyectada al iniciar cada sesión de tutoría
│
├── curriculum/                        # [Fase 1] Definición viva del currículo y DAG
│   ├── curriculum.yaml                # Índice maestro de pilares, etapas y módulos
│   └── modules/                       # Convención obligatoria: <ID>_<slug>/
│       └── P2-E2-M01_vectores_matrices/
│           ├── module.md              # Encuadre Einstickman + guía de las 4 etapas
│           ├── by_hand.md             # Rejillas/ejercicios manuales (+ CSV/tabla opcional)
│           ├── under_the_hood.md      # Guía de inspección interna / experimento
│           └── synthesis.md           # Preguntas Feynman, contraejemplos y checklist
│
├── practice/                          # [Fase 1] Código "desde cero" y pruebas verificables
│   ├── typescript/                    # Base principal: TS estricto (strict: true, sin any) sobre JS
│   │   └── P2-E2-M01/
│   ├── python_ds/                     # Track especializado: Data Science, verificación y dis
│   │   └── P2-E2-M01/
│   └── c/                             # [E2/E3] C mínimo, punteros y binarios propios (P4-E2-M03, P5-E3-M01)
│
├── resources/                         # [Fase 1] Sistema de ingesta progresiva
│   ├── inbox/                         # Buzón crudo: 1 archivo .md/.txt por enlace/tema (WIP máx: 5)
│   └── catalog/                       # Fichas triadas/integradas (RES-001.yaml, RES-002.yaml, RES-003.yaml...)
│
├── progress/                          # [Fase 1] Estado real y evidencia anti-impostor
│   ├── progress.yaml                  # Estado por módulo, 4 etapas y repaso espaciado
│   ├── evidence_log.yaml              # Registro verificable de logros e intentos
│   └── assessments/                   # Diagnósticos E0 y autopsias de errores
│
├── .github/workflows/                 # [Fase 2] CI YAML/DAG, regeneración memory/ e Issue inbox
│
├── lab-ui/                            # [Fase 2] App web local (Vite + React + TS)
│                                      # Lee curriculum/, resources/ y progress/ sin migrar nada
│
└── sandboxes/                         # [Fase 3] CLI de ingesta y Docker aislados para RE L3/L4
```

---

## 3. Contratos de Datos Canónicos (Esquemas YAML)

Todos los archivos YAML comparten exactamente las convenciones definidas en [README.md](../README.md#3-convenciones-canónicas-del-proyecto):

- ID de módulo: `P[0-5]-E[0-3]-M[0-9]{2}`
- ID de recurso: `RES-[0-9]{3}` (no reutilizable tras `archived`)
- ID de evidencia: `EV-[0-9]{3}`
- Claves de las 4 etapas: `by_hand`, `from_scratch`, `under_the_hood`, `synthesis`
- Estados de módulo: `locked | available | in_progress | paused | verified | mastered`
- Estados de recurso: `inbox | triaged | integrated | completed | archived`
- Tipos de recurso: `video | article | paper | interactive | book_chapter | exercise | tool`
- Estados de evidencia: `draft | verified | superseded`
- Niveles de asistencia IA (`ai_assistance`): `none | socratic_hints | adversarial_review | guided_solution`

### 3.1 `curriculum/curriculum.yaml`

Describe el grafo curricular completo y la relación entre pilares, etapas y módulos.

```yaml
schema_version: "1.0"
project: "Autodidacta"
updated_at: "2026-12-26"

pillars:
  - id: P0
    name: "Capacidad de Aprendizaje"
  - id: P1
    name: "Lógica y Pensamiento Formal"
  - id: P2
    name: "Matemática By Hand"
  - id: P3
    name: "Razonamiento y Resolución de Problemas"
  - id: P4
    name: "Programación a Mano y Fundamentos"
  - id: P5
    name: "Ingeniería Inversa Ética"

curriculum_stages:
  - id: E0
    name: "Diagnóstico Sin Ego y Arranque de Hábito"
  - id: E1
    name: "Cimientos Sólidos y Desbloqueo Matemático-Lógico"
  - id: E2
    name: "Construcción desde Cero e Inspección Interna"
  - id: E3
    name: "Síntesis Profesional: AI By Hand, Sistemas y RE de Binarios"

modules:
  - id: "P2-E2-M01"
    title: "Vectores, producto punto, matrices 2x2/3x3 y Wx + b (By Hand)"
    pillar: P2
    curriculum_stage: E2
    prerequisites: ["P2-E1-M01"]
    estimated_hours: 6
    content_ready: true
    tags: ["algebra-lineal", "ai-by-hand", "data-science", "typescript"]
    pedagogical_framing:             # Momentos 1, 2 y 4 de Einstickman (3 en stages.by_hand->from_scratch; 5 en stages.synthesis)
      historical_motivation: "Resolver sistemas lineales y describir transformaciones geométricas sin recalcular cada coordenada por separado"
      visual_intuition: "Cada fila de W define una dirección; multiplicar Wx evalúa cuánto se alinea x con cada dirección y + b desplaza el origen"
      counterexample_prompt: "¿Qué ocurre con la matriz resultante si W es 2x3 y x tiene dimensión 2? ¿Y por qué AB no siempre es igual a BA?"
    paths:                             # Claves aplicables según el módulo (practice_c opcional para E2/E3; assessment_file en E0)
      module_dir: "curriculum/modules/P2-E2-M01_vectores_matrices"
      practice_ts: "practice/typescript/P2-E2-M01"
      practice_python_ds: "practice/python_ds/P2-E2-M01"
    stages:
      by_hand: "Multiplicar vectores y matrices 2x2 y 3x3 y calcular Wx + b en papel/tabla paso a paso"
      from_scratch: "Implementar dot, matvec, matmul y linearLayer en TypeScript estricto (tsc --noEmit con strict: true, sin any) y node --test; verificar paridad con unittest (compatible con pytest) en Python puro (sin numpy)"
      under_the_hood: "Comparar arrays anidados vs memoria contigua (Float64Array en JS/TS y layout row-major / dis en Python)"
      synthesis: "Explicar Wx + b como producto punto por fila (proyección escalar de x sobre la fila w_i, escalada por ||w_i||) + sesgo b, responder un contraejemplo y pasar revisión adversarial"
    exit_criteria:
      - "3 ejercicios matriciales 2x2/3x3 y Wx + b resueltos sin errores a mano"
      - "Suite TS estricto de dot, matvec, matmul y linearLayer en verde con ai_assistance: none (+ comprobación numérica en Python DS)"
      - "Explicación Feynman + contraejemplo registrados y vinculados en evidence_log.yaml"
    resources: ["RES-001", "RES-003"]
```

### 3.2 `resources/catalog/RES-###.yaml` (`resource.yaml`)

Cada recurso externo (video, artículo, paper, herramienta, demo interactiva como `byhand.ai`) **debe** transformarse en práctica activa antes de pasar a `integrated` mediante el campo obligatorio `by_hand_adaptation`.

```yaml
schema_version: "1.0"
id: "RES-001"
title: "AI by Hand — Matrix Multiplication & Linear Layer"
type: interactive          # video | article | paper | interactive | book_chapter | exercise | tool
url: "https://byhand.ai"
author: "Prof. Tom Yeh"
status: integrated         # inbox | triaged | integrated | completed | archived
added_at: "2026-12-26"
triaged_at: "2026-12-26"     # null si se archiva directo desde inbox
completed_at: null
archived_reason: null      # Obligatorio solo si status == archived
pillars: [P2, P4]          # P4 se enlaza al mapear módulos de programación (ej. P4-E3-M01)
curriculum_stage: E2
mapped_modules: ["P2-E2-M01"]
evidence_ids: []           # Al menos 1 EV-### con status: verified por módulo mapeado para pasar a completed
time_estimate_min: 45
cost: "freemium"           # free | freemium | paid
license_or_notes: "Solo se usa el concepto abierto y ejercicios propios; no se copia material pago."

# Obligatorio para pasar de status 'triaged' -> 'integrated'
by_hand_adaptation:
  core_concept: "Flujo celda por celda de Y = Wx + b con dimensiones 2x2 y 3x3"
  manual_task: "Construir tabla propia con entradas enteras pequeñas y calcular salida + cambio ante una perturbación"
  verification_step: "Contrastarlo contra linearLayer() en TypeScript estricto y linear_layer() en Python DS puro con tolerancia 1e-6"
```

> **Semilla inicial del catálogo en `Fase 1`:** `RES-001` (*AI by Hand*, `byhand.ai`), `RES-002` (IndustriaHacker — `SWZrWi2OiWE&t=231s`, rigor analítico/criptografía/RE defensiva) y `RES-003` (Einstickman — `1WTzR3hHZxA`, sistema pedagógico de 5 momentos).

### 3.3 `progress/progress.yaml`

Registra el avance real del estudiante, el estado de las 4 etapas por módulo, la calibración de confianza (clave contra el síndrome del impostor) y la cola de repaso espaciado.

```yaml
schema_version: "1.0"
student_profile:
  pace_mode: "standard"    # minimum | standard | deep
  primary_language: "typescript"
  runtime_base: "javascript"
  data_science_language: "python"
  bridge_ecosystems: ["react-native", "c-minimal"]
  by_hand_format: "combined"               # paper | spreadsheet | combined
  ai_tutor_channel: "antigravity_subscription" # antigravity_subscription | gemini_web_gem | api_or_local (ver plan/05_TUTOR_IA_Y_MEMORIA_GITHUB.md)

active_wip_limit: 2        # Máximo de módulos principales en estado in_progress

modules:
  P2-E2-M01:
    status: in_progress    # locked | available | in_progress | paused | verified | mastered
    waived_via_e0: false   # Si es true (eximido en E0), permite verified con evidencia del diagnóstico
    waived_assessment_ref: null
    started_at: "2027-01-11"
    completed_at: null
    stages_completed:
      by_hand: true
      from_scratch: true
      under_the_hood: false
      synthesis: false
    confidence_before: 2   # Escala 1-5 del módulo completo (en evidence_log.yaml es por evidencia individual)
    confidence_after: null # Escala 1-5 al verificar el módulo (se rellena al cerrar)
    feynman_defense_evidence_id: null # EV-### (stage: synthesis, ai_assistance: adversarial_review, status: verified)
    review_schedule:
      interval_days: null  # Se activa al cerrar synthesis; progresión: 1 -> 3 -> 7 -> 14 -> 30 -> 60
      next_review_at: null
      review_count: 0
    notes: "Confundí el orden filas/columnas en el primer ejercicio 3x2; ya corregido."
```

**Reglas de transición de estado de módulo:**
- `locked` → `available`: todos los `prerequisites` en `curriculum.yaml` están en `verified` o `mastered` (o eximidos con `waived_via_e0: true`).
- `available` → `in_progress`: el módulo se inicia respetando `active_wip_limit: 2`.
- `in_progress` ↔ `paused`: libera un espacio de `active_wip_limit` conservando el progreso en `stages_completed`.
- `in_progress` → `verified`: las 4 claves de `stages_completed` son `true`, existe al menos 1 entrada `verified` en `evidence_log.yaml` para `from_scratch` (`ai_assistance: none`) y 1 para `synthesis` (`feynman_defense_evidence_id`), y se completan `completed_at`, `confidence_after` y `review_schedule.next_review_at` (`+1` o `+3` días). Las entradas con `ai_assistance: guided_solution` **no** cierran `from_scratch` (ni ninguna etapa donde hayan sustituido el intento propio) hasta existir una reimplementación posterior con `ai_assistance: none`.
- `locked` / `available` → `verified` (exención `E0`): `waived_via_e0: true` + `waived_assessment_ref` apuntando al archivo de diagnóstico en `progress/assessments/` (no consume cupo de `active_wip_limit`; permanece en `verified` salvo que el estudiante elija rendir `synthesis` + repasos para elevarlo a `mastered`).
- `verified` → `mastered`: el módulo superó al menos 2 repasos espaciados (`review_count >= 2`), tiene `confidence_after >= 4` y `feynman_defense_evidence_id` apunta a una entrada `verified` con `stage: synthesis` y `ai_assistance: adversarial_review`. Si se falla un repaso espaciado, `interval_days` retrocede a `1` o `3`.

### 3.4 `progress/evidence_log.yaml`

Bitácora objetiva anti-impostor. Registra hechos verificables, no opiniones emocionales.

```yaml
schema_version: "1.0"
entries:
  - id: "EV-001"
    date: "2027-01-14"
    module_id: "P2-E2-M01"
    stage: from_scratch    # by_hand | from_scratch | under_the_hood | synthesis
    status: verified       # draft | verified | superseded
    ai_assistance: "none"  # none | socratic_hints | adversarial_review | guided_solution
    artifact_path: "practice/typescript/P2-E2-M01/linalg.test.ts"
    secondary_artifacts: ["practice/python_ds/P2-E2-M01/test_linalg.py"]
    objective_proof: "Implementé dot, matvec, matmul y linearLayer en TypeScript estricto (tsc --noEmit con strict: true, sin any) y sin autocompletado; 10/10 tests node --test en verde y paridad 1e-6 verificada con unittest (compatible con pytest) en Python puro."
    error_category: "edge_case" # intuition | notation | logic_or_types | implementation_bug | edge_case | null
    friction_or_bug_found: "Olvidé validar incompatibilidad de dimensiones (m x k) vs (k x n); detectado por test de borde."
    takeaway: "Puedo derivar y codificar multiplicación matricial y capa lineal desde cero en menos de 20 minutos."
    confidence_before: 2
    confidence_after: 4
```

---

## 4. Arquitectura del Motor Interactivo "By Hand" (`Fase 2`)

Solo se construirá tras cumplir la compuerta de salida de `Fase 1` (ver [plan/04_HOJA_DE_RUTA_Y_PRIMER_CORTE.md](04_HOJA_DE_RUTA_Y_PRIMER_CORTE.md)).

### Comparativa de opciones tecnológicas para la UI local (`Fase 2`)

| Opción | Ventajas | Desventajas | Veredicto |
| :--- | :--- | :--- | :--- |
| **Markdown + CSV / Hojas locales / Jupyter ligero** | Cero desarrollo UI, funciona hoy mismo, máximo foco en estudiar | Sin visualizaciones reactivas tipo *byhand.ai* ni DAG clicable | **Elegida para `Fase 1`** |
| **App web local Vite + React + TypeScript (`lab-ui/`)** | Reutiliza tu stack JS/TS, carga YAML/MD estáticos en build o dev server local, ideal para simuladores matriciales paso a paso y grafo DAG interactivo | Requiere tiempo de implementación (prohibido antes de validar el hábito en `Fase 1`) | **Elegida para `Fase 2`** |
| **Fullstack web con backend/DB (Next.js + Postgres)** | Multi-dispositivo, auth, persistencia en servidor | Complejidad innecesaria para un usuario individual; rompe la simplicidad de Git + texto plano | **Descartada** |

### Módulos previstos de `lab-ui/` en `Fase 2` (solo lectura del repo + export YAML/JSON)
1. **Explorador DAG interactivo:** renderiza `curriculum.yaml` coloreado con `progress.yaml`.
2. **Rejillas reactivas *By Hand*:** mini-widgets puros en TS para editar entradas `2×2`/`3×3` y ver paso a paso producto punto, `Wx + b`, ReLU/softmax, gradiente y atención `Q, K, V` (sin frameworks de ML).
3. **Cola de repaso espaciado y visor de evidencias:** muestra hoy qué módulos tienen `next_review_at <= hoy` y la evolución de confianza real (`confidence_before` → `confidence_after`).
4. **Visor de bandeja `resources/inbox/`:** permite revisar el WIP acumulado y preparar el YAML de triaje.

---

## 5. Registro de Decisiones de Arquitectura (ADRs)

| ID | Decisión | Alternativa descartada | Razón / Trade-off |
| :--- | :--- | :--- | :--- |
| `ADR-01` | **Content-as-Code** (`Markdown + YAML + Git`) como base de `Fase 1` | Construir LMS/app web desde el inicio | Maximiza tiempo de estudio real y evita procrastinación disfrazada de ingeniería |
| `ADR-02` | **TypeScript estricto (base JS)** para ingeniería/fundamentos + **Python** para el track especializado de Data Science y `dis` | Duplicar todo en dos currículos completos o ignorar TS | Respeta el estándar profesional actual de JS/TS sin sacrificar el ecosistema de Data Science |
| `ADR-03` | **Separar `E0`–`E3` (currículo) de `Fase 0`–`Fase 3` (sistema)** | Usar un solo eje "Fase 1..4" para ambos | Evita ambigüedad entre "qué estoy estudiando" y "qué infraestructura estoy construyendo" |
| `ADR-04` | **Campo obligatorio `by_hand_adaptation`** en `resource.yaml` | Guardar solo URL + resumen del recurso | Impide el consumo pasivo de videos/artículos y fuerza conversión a ejercicio verificable |
| `ADR-05` | **Límite WIP estricto** (`active_wip_limit: 2` en módulos, `5` ítems máx. en `resources/inbox/`) | Cola infinita de recursos y módulos abiertos | Reduce parálisis por decisión y el síndrome de "nunca termino nada" |
| `ADR-06` | **Sandboxes Docker locales hasta `Fase 3`** para RE `L3`/`L4` | Instalar herramientas pesadas de RE desde `Fase 0` | En `E1` y parte de `E2` bastan DevTools, `curl`, `python3 -m dis` y `xxd`; no hay que bloquear el inicio |
| `ADR-07` | **Tutor IA vía suscripción Gemini en Antigravity + memoria en GitHub** (`memory/STUDENT_STATE.md`) | API de pago embebida en `lab-ui/` o *scraping* de sesión web | \$0 de costo API extra, 100% dentro de ToS, memoria auditable y portable (ver [05_TUTOR_IA_Y_MEMORIA_GITHUB.md](05_TUTOR_IA_Y_MEMORIA_GITHUB.md)) |
| `ADR-08` | **Encuadre pedagógico Einstickman (`pedagogical_framing`)** en `curriculum.yaml` | Arrancar módulos con definiciones abstractas o ejercicios mecánicos | Combate la memorización ciega con motivación histórica, intuición visual y contraejemplos (`RES-003`) |
