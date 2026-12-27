# 05 — Tutor IA Anti-Spoilers y Memoria Auto-Alimentada en GitHub

> **Estado actual:** `Fase 1` — `GEMINI.md`, `.agents/rules/tutor-socratico.md`, `.agents/skills/sesion-estudio/SKILL.md` y `memory/STUDENT_STATE.md` **ya están creados** y activos para Antigravity. Los workflows de GitHub Actions permanecen planificados para `Fase 2`.

Este documento responde con rigor técnico a dos preguntas clave:

1. **¿Puedo conectar Autodidacta a mi suscripción actual de Gemini sin pagar una API aparte?**
2. **¿Cómo diseño una memoria que se auto-alimente desde GitHub y un Tutor IA que me diga *qué hacer* si estoy estancado, sin darme la respuesta?**

---

## 1. Evaluación Honesta: Suscripción de Gemini vs. API Key

### Respuesta corta
**No directamente por API.** Una suscripción personal de consumo de Google AI (**AI Plus / AI Pro / AI Ultra** vía Google One) **no** entrega una API key REST/SDK para consumirla desde una aplicación web propia (`lab-ui/`) ni desde scripts externos. Envolver, hacer *scraping* o automatizar sesiones de `gemini.google.com` vulnera los Términos de Servicio y es frágil, por lo que queda **expresamente descartado**.

**Sin embargo, SÍ puedes aprovechar tu suscripción actual al 100% con \$0 de costo API adicional** si el Tutor vive en una superficie oficial que autentica tu suscripción directamente sobre este repositorio local/GitHub.

### Comparativa de los 3 Caminos Oficiales

| Camino | Superficie | Costo extra sobre tu suscripción | Acceso vivo al repo / GitHub | Veredicto |
| :--- | :--- | :--- | :--- | :--- |
| **Camino 1 — Antigravity + repo GitHub** | Google Antigravity (`App`, `agy` CLI o extensiones IDE) abriendo la carpeta `Autodidacta/` | **\$0** (usa la cuota de tu plan personal Google AI: Free / Plus / Pro / Ultra; los planes Pro/Ultra pagos incluyen cuotas cada 5 h y modelos frontier) | **Sí, nativo.** Lee y edita `progress/`, `memory/`, `practice/`, corre `node --test`/`pytest` y carga reglas automáticamente desde `GEMINI.md` / `.agents/` | **RECOMENDADO (`Fase 1` y `Fase 2`)** |
| **Camino 2 — Gemini Web + "Gem" + Import de GitHub** | `gemini.google.com` con un *Gem* configurado como Tutor Socrático | **\$0** (incluido en tu suscripción consumer) | **Parcial (snapshot).** *Add file → More Uploads → Import code* importa una instantánea del repositorio GitHub, pero **no** se sincroniza automáticamente con commits nuevos; hay que re-importar | **Complemento móvil/navegador** |
| **Camino 3 — Chat embebido en `lab-ui/` vía API o local** | Widget web dentro de `lab-ui/` llamando a la API de Gemini (Google AI Studio) o a un modelo local (Ollama) | **Variable.** La Gemini API se factura aparte (*free tier* con límites o *pay-as-you-go*; no comparte cuota con la suscripción consumer, aunque conviene revisar si tu cuenta tiene créditos promocionales en AI Studio). Ollama local cuesta \$0 | **Sí, vía backend local** que habría que construir y mantener | **Opcional en `Fase 3` (descartado para `Fase 1`–`Fase 2`)** |

> [!NOTE]
> **Nota importante sobre `gemini-cli`:** el acceso de cuentas personales / suscripciones consumer de Google AI (**Free, Plus, Pro y Ultra**) fue migrado desde `@google/gemini-cli` hacia **Antigravity CLI (`agy`)**. El `gemini-cli` clásico quedó orientado a licencias empresariales *Gemini Code Assist*.

**Decisión recomendada (`ADR-07` en [02_ARQUITECTURA_DEL_SISTEMA.md](02_ARQUITECTURA_DEL_SISTEMA.md#5-registro-de-decisiones-de-arquitectura-adrs)):** mantener `lab-ui/` (cuando llegue `Fase 2`) como un laboratorio visual determinista (*By Hand*, sin chat de pago embebido) y usar **Camino 1 (Antigravity + repo privado en GitHub)** como Tutor IA principal sobre tu suscripción existente.

---

## 2. Sistema de Memoria Auto-Alimentada desde GitHub

En lugar de montar una base de datos vectorial prematura o un servicio pago de memoria en `Fase 1`, la memoria vive **en texto plano versionado dentro de tu repositorio privado de GitHub**. Es auditable, portable, legible por cualquier modelo futuro y se auto-actualiza de forma determinista.

### 2.1 Capa de Memoria Viva: `memory/STUDENT_STATE.md`

Es un resumen compacto (**objetivo: < 150 líneas**) que se **reconstruye de forma asistida en `Fase 1` y automática en `Fase 2`** a partir de `progress/progress.yaml`, `progress/evidence_log.yaml` y `resources/catalog/RES-*.yaml`. Sirve para que el Tutor IA recupere tu contexto exacto en el primer turno sin leer decenas de archivos ni quemar tokens.

**Secciones exactas de `memory/STUDENT_STATE.md`:**

1. **Snapshot de foco actual:** `pace_mode`, módulos en `in_progress` (`active_wip_limit: 2`), etapa pendiente (`by_hand`, `from_scratch`, `under_the_hood` o `synthesis`) y módulos en `paused`.
2. **Mapa de bloqueos y errores recurrentes:** agregación de `friction_or_bug_found` (últimos 30–60 días) agrupados por pilar (obtenido por *join* con `curriculum.yaml` vía `module_id`) y por `error_category` (`intuition | notation | logic_or_types | implementation_bug | edge_case`).
3. **Evidencia verificada reciente (ancla anti-impostor):** últimas 5 entradas con `status: verified` en `evidence_log.yaml` (solo `id`, fecha, módulo, prueba objetiva y delta de confianza).
4. **Cola de repaso espaciado:** módulos con `next_review_at <= hoy` ordenados por antigüedad.
5. **Estado de `resources/inbox/`:** conteo actual frente al límite WIP de `5` ítems y recursos `triaged` en umbral de poda (`60` días revisión / `90` días candidato a `archived`).

### 2.2 Flujo de Auto-Alimentación (2 Niveles Progresivos)

```text
  Sesión de estudio en Antigravity (Camino 1)
         │  Actualiza progress.yaml / evidence_log.yaml / RES-*.yaml
         ▼
  [ Nivel A — Fase 1: Actualización asistida al cerrar sesión ]
         │  La skill .agents/skills/sesion-estudio/SKILL.md refresca
         │  memory/STUDENT_STATE.md (<150 líneas) sin scripts ni hooks
         │  obligatorios antes de hacer git push
         ▼
  GitHub (repo privado)
         │
         ├──► [ Nivel B — Fase 2: GitHub Actions gratuitas ]
         │      1. On push a main: valida YAML/DAG y regenera memory/STUDENT_STATE.md
         │         (en modo verificación, o auto-commit con [skip ci] + git pull --rebase
         │         local para evitar conflictos)
         │      2. Cron semanal (lunes 08:00): actualiza GitHub Issue "Foco Semanal"
         │         con repasos vencidos y módulos activos
         │      3. Issue con label "inbox" (captura desde el celular): crea
         │         un .md en resources/inbox/ si WIP < 5; si WIP == 5, comenta
         │         recordando que debes triar o archivar uno primero
         ▼
  Cualquier nueva sesión (PC / CLI / snapshot a Gemini Web) arranca con memoria fresca
```

**Ventaja clave:** la memoria **no** depende de que una IA "recuerde" conversaciones viejas; se deriva de tus datos verificados reales en Git.

---

## 3. Tutor Anti-Spoilers: "Dime Qué Hacer Si Estoy Estancado"

El objetivo es que la IA actúe como un entrenador exigente que **diagnostica dónde te atascas y te prescribe el siguiente paso ejecutable**, nunca como un autocompletador que te arruina el aprendizaje.

### 3.1 Dónde viven las reglas (activas desde `Fase 1`)

En `Fase 1`, el repositorio aprovecha el descubrimiento nativo de personalizaciones de Antigravity:

| Archivo activo | Rol | Carga en contexto |
| :--- | :--- | :--- |
| `GEMINI.md` (raíz del repo) | Identidad del proyecto, stack (`TypeScript estricto base JS + Python DS`), convenciones canónicas y remisión al contrato del Tutor | Siempre activo (`always_on`) al abrir `Autodidacta/` |
| `.agents/rules/tutor-socratico.md` | Prohibición explícita de entregar soluciones completas en *Modo 2*, compuerta previa de intento y protocolo de desbloqueo en 4 niveles | Siempre activo (`always_on`) durante sesiones de estudio |
| `.agents/skills/sesion-estudio/SKILL.md` | Flujo repetible al iniciar/cerrar sesión: leer `memory/STUDENT_STATE.md`, verificar WIP, ejecutar chequeo de bloqueo y cerrar registrando `EV-###` | Bajo demanda (cuando inicias una sesión) |

### 3.2 Protocolo de Desbloqueo en 4 Niveles

Cuando escribas *"estoy estancado"* o pidas ayuda sobre un ejercicio:

- **Compuerta previa obligatoria (sin esto, no hay pista):**
  El Tutor te pide 3 líneas breves antes de responder con pistas:
  1. Qué probaste exactamente (código, cálculo manual o razonamiento).
  2. Qué esperabas que ocurriera (tu hipótesis).
  3. Dónde exactamente se rompió (error, test, paso algebraico o duda de diseño).

- **Nivel 0 — Clasificación del bloqueo (diagnóstico rápido):**
  El Tutor identifica cuál de 4 tipos es tu atasco: *(a)* **intuición/concepto** (`intuition`), *(b)* **notación matemática** (`notation`), *(c)* **descomposición lógica / tipos TS** (`logic_or_types`), o *(d)* **bug de implementación o caso borde** (`implementation_bug` / `edge_case`).

- **Nivel 1 — Micro-acción concreta (máx. 5 min, *qué hacer ahora*):**
  Prescribe una acción observable sin revelar la solución. Ejemplos reales:
  - *"Reduce la matriz a `2×2` con solo `0` y `1` y calcula la fila 0 en papel."*
  - *"Antes de escribir el cuerpo, escribe únicamente la firma de tipos en TypeScript (`strict: true`, sin `any`) y el tipo de retorno."*
  - *"Dibuja una tabla de estados de 2 nodos y comprueba si existe alguna transición no cubierta (`never`)."*
  - *"Añade un test mínimo en `node --test` (o `unittest` / `pytest` en Python DS) que reproduzca solo el caso borde que falla."*
  - *"En `python3 -m dis`, anota qué opcode crees que aparecerá dentro del bucle antes de ejecutarlo y compáralo con la salida real."*

- **Nivel 2 — Contraejemplo o hipótesis rota (estilo Einstickman, `RES-003`):**
  Te muestra un caso mínimo donde tu hipótesis actual falla (*"¿qué pasa si quito esta condición o le paso un array vacío?"*) para que tú deduzcas la corrección.

- **Nivel 3 — Desbloqueo de un solo eslabón (tras 20–30 min documentados):**
  Desbloquea **únicamente el paso exacto** que impide avanzar (nunca el ejercicio entero). Si aun así pides explícitamente la solución comentada completa, la IA la entrega pero **exige registrarla con `ai_assistance: "guided_solution"`** en `evidence_log.yaml`; esa entrada **no** cierra `from_scratch` como `verified` hasta existir una reimplementación posterior independiente con `ai_assistance: "none"`.

### 3.3 Limitación honesta y defensa en dos capas

> [!WARNING]
> Ningún conjunto de instrucciones en Markdown (`GEMINI.md` / `.agents/rules/`) puede impedir técnicamente que un LLM ceda si el usuario le exige con insistencia *"dame la respuesta ya"*.

Por eso la defensa es en **dos capas**:
1. **Capa preventiva (fricción cognitiva):** reglas siempre activas + protocolo de 4 niveles + compuerta previa de 3 líneas.
2. **Capa verificable (integridad):** clasificación honesta `ai_assistance` en `evidence_log.yaml` (`guided_solution` no cierra `from_scratch`) + sesiones de zona limpia sin autocompletado.

---

## 4. Seguridad y Privacidad del Repositorio GitHub

1. **Visibilidad pública elegida (`github.com/mendozalz/Autodidacta`):** al ser un repositorio **público**, evita subir datos personales sensibles, autopsias demasiado privadas o notas que no desees compartir; si en algún momento prefieres privacidad total para tu bitácora, puedes cambiarlo a privado o mover los registros personales fuera de Git.
2. **Cero secretos en Git:** nunca guardar API keys, tokens de GitHub ni binarios de terceros (incluidos *crackmes* de `P5-E3-M01`) dentro del repositorio.
3. **Permisos mínimos en GitHub Actions (`Fase 2`):** usar `GITHUB_TOKEN` con permisos explícitos solo de lectura/escritura en `contents` e `issues`, sin exponer secretos innecesarios.
