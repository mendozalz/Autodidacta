# `P0-E0-M01` — Sistema de Estudio, Bitácora y Chequeo Rápido `P3`/`P5`

> **Etapa:** `E0` · **Pilar:** `P0` (Capacidad de Aprendizaje) · **Duración estimada:** `2 h`
> **Prerequisitos:** ninguno · **Recursos vinculados:** `RES-003` (Einstickman), `RES-004` (Karpicke y Roediger, *Science* 2008)

## Ficha de la Lección

- **Introducción:** establece una rutina sostenible basada en recuperación activa (*testing effect*) y evidencia verificable, para avanzar sin caer en la ilusión de competencia de releer o copiar soluciones.
- **Qué aprenderás:**
  - Diseñar un ritmo semanal sostenible (`standard` / `minimum`) que evite rachas en cero.
  - Distinguir consumo pasivo (ver tutoriales) de recuperación activa medible.
  - Registrar fricciones reales en bitácora y evidencia objetiva para reducir el síndrome del impostor.
- **Para qué sirve en la vida real y qué carreras abarca:** onboarding técnico autónomo en repositorios desconocidos, preparación estructurada de entrevistas/certificaciones y documentación técnica trazable (`ADR`, *postmortems*, *runbooks*). Relevante en **Ingeniería de Software**, **Data Science / ML**, **Tech Lead / Staff Engineer** e **Investigación aplicada**.
- **Contrastes externos verificados:**
  - `RES-004` (paper, *Science* 2008): [The critical importance of retrieval for learning — Karpicke y Roediger (PubMed)](https://pubmed.ncbi.nlm.nih.gov/18276894/).
  - `RES-003`: [Einstickman — Cómo estudiar matemáticas desde cero](https://www.youtube.com/watch?v=1WTzR3hHZxA) (enfoque visual de comprensión antes de memorizar).
- **Aporte de rigor (trampa real y señal de dominio):**
  - *Trampa habitual:* estudiar 6 temas en paralelo y confundir familiaridad visual con dominio real; ante un editor vacío sin autocompletado se bloquea todo.
  - *Señal de dominio:* puedes cerrar los apuntes, reconstruir las 3 ideas centrales y superar una verificación objetiva con tu propio intento (`ai_assistance: none`).

## Encuadre Pedagógico (5 Momentos)

1. **Problema real / motivación:** la mayoría de autodidactas abandona no por falta de capacidad, sino por intentar estudiar todo a la vez, consumir tutoriales sin fricción o no tener evidencia objetiva contra el síndrome del impostor.
2. **Intuición visual:** imagina tu atención como una mesa pequeña donde solo caben **2 cuadernos abiertos** (`active_wip_limit: 2`). Si pones 6, se caen todos.
3. **Progresión (`by_hand → from_scratch`):** primero mapeas tu semana real en papel; después dejas operativos tu perfil y los 3 diagnósticos `E0`.
4. **Contraejemplo / ruptura de hipótesis:** *¿qué pasa si tu semana ideal de 8 horas se convierte en una semana caótica de trabajo?* Sin el modo `minimum` (`3.5–5.2 h/sem`), la racha cae a cero y llega la culpa. Con él, nunca bajas a cero.
5. **Conexión y evaluación cualitativa:** en `synthesis.md` escribes tu primera explicación Feynman y una autopsia inicial breve.

## Las 4 Etapas de este Módulo

1. **`by_hand`:** completa [by_hand.md](by_hand.md) (mapa semanal + chequeo rápido `P3`/`P5`).
2. **`from_scratch`:** ajusta `student_profile` en `progress/progress.yaml` con tu ritmo real (`minimum | standard | deep`) y `by_hand_format` (`paper | spreadsheet | combined`).
3. **`under_the_hood`:** completa [under_the_hood.md](under_the_hood.md) (predicción vs. fricción real observada en tus primeros días).
4. **`synthesis`:** completa [synthesis.md](synthesis.md), registra `EV-001` en `progress/evidence_log.yaml` y desbloquea los 3 diagnósticos `E0` (`P1-E0-M01`, `P2-E0-M01`, `P4-E0-M01`).
