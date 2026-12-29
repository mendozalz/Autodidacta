import type { LogicTab } from "./logicNotations.ts";

export type ViewId = "logic" | "matrix" | "roadmap";

export interface TourStep {
  readonly id: string;
  readonly targetId: string;
  readonly view: ViewId;
  readonly logicTab?: LogicTab;
  readonly matchAnyView?: boolean;
  readonly title: string;
  readonly body: string;
  readonly microAction: string;
}

export const TOUR_STORAGE_KEY = "autodidacta.tour.v1.completed";

export const TOUR_STEPS: readonly TourStep[] = [
  {
    id: "nav",
    targetId: "sidebar-nav",
    view: "logic",
    matchAnyView: true,
    title: "Tres mesas de trabajo y atajos",
    body: "Cada vista tiene su atajo numérico (1, 2, 3). El contador inferior muestra tu límite WIP y los módulos verificados leídos desde YAML.",
    microAction: "Pulsa 1, 2 o 3 en cualquier momento fuera de un campo de texto.",
  },
  {
    id: "notation",
    targetId: "notation-switcher",
    view: "logic",
    title: "Lógica agnóstica al lenguaje",
    body: "Por defecto se usa lógica formal (V = Verdadero, F = Falso). Puedes alternar en vivo a TypeScript, Python o Blood (pre-alpha) para ver la misma idea en cuatro sintaxis.",
    microAction: "Cambia entre Formal y Python para comprobar cómo solo cambia la escritura.",
  },
  {
    id: "demorgan",
    targetId: "demorgan-table",
    view: "logic",
    logicTab: "demorgan",
    title: "Primero tu hipótesis, luego la comprobación",
    body: "Completa cada celda antes de verificar. Si comparas contra el error común, verás la fila exacta que actúa como contraejemplo.",
    microAction: "Rellena las 8 celdas y pulsa Comprobar intento.",
  },
  {
    id: "matrix",
    targetId: "matrix-workbench",
    view: "matrix",
    title: "Capa lineal paso a paso",
    body: "En Predicción a mano calculas y = Wx + b antes de ver el resultado. En Flujo reactivo modificas pesos o entradas y observas el efecto en cada fila.",
    microAction: "Prueba calcular y₀ e y₁ en papel y cambia después a Flujo reactivo.",
  },
  {
    id: "roadmap",
    targetId: "roadmap-view",
    view: "roadmap",
    title: "Progreso vivo sin cajas negras",
    body: "Los estados, evidencias y recursos provienen en vivo de curriculum.yaml, progress.yaml y evidence_log.yaml.",
    microAction: "Filtra por pilar abajo o pulsa ? cuando quieras repetir esta guía.",
  },
];
