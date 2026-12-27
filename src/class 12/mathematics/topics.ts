import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const relationsLesson = (topic: number) =>
  dynamic(() =>
    import("./relations-and-functions/lesson").then((m) => m.topic(topic)),
  );
const relations = {
  "types-of-relations": relationsLesson(1),
  "types-of-functions": relationsLesson(2),
};
const lesson = (topic: number) =>
  dynamic(() =>
    import("./application-of-derivatives/lesson").then((m) => m.topic(topic)),
  );
const derivatives = {
  "rate-of-change-of-quantities": lesson(1),
  "increasing-and-decreasing-functions": lesson(2),
  "maxima-and-minima": lesson(3),
};
const integralsLesson = (topic: number) =>
  dynamic(() =>
    import("./application-of-integrals/lesson").then((m) => m.topic(topic)),
  );
const integrals = {
  "area-under-simple-curves": integralsLesson(1),
  "curves-that-cross-the-axis": integralsLesson(2),
};
const geometryLesson = (topic: number) =>
  dynamic(() =>
    import("./three-dimensional-geometry/lesson").then((m) => m.topic(topic)),
  );
const geometry = {
  "direction-cosines-and-direction-ratios": geometryLesson(1),
  "lines-in-space": geometryLesson(2),
};
const programmingLesson = (topic: number) =>
  dynamic(() =>
    import("./linear-programming/lesson").then((m) => m.topic(topic)),
  );
const programming = {
  "linear-programming-with-graphs": programmingLesson(1),
};
const inverseLesson = (topic: number) =>
  dynamic(() =>
    import("./inverse-trigonometric-functions/lesson").then((m) =>
      m.topic(topic),
    ),
  );
const inverse = {
  "principal-values": inverseLesson(1),
  "properties-of-inverse-functions": inverseLesson(2),
};
const matricesLesson = (topic: number) =>
  dynamic(() => import("./matrices/lesson").then((m) => m.topic(topic)));
const matrices = {
  "order-and-equality": matricesLesson(1),
  "operations-on-matrices": matricesLesson(2),
  "transpose-and-inverse": matricesLesson(3),
};
const determinantsLesson = (topic: number) =>
  dynamic(() => import("./determinants/lesson").then((m) => m.topic(topic)));
const determinants = {
  "determinant-and-area": determinantsLesson(1),
  "cofactors-and-inverse": determinantsLesson(2),
  "systems-of-equations": determinantsLesson(3),
};
const continuityLesson = (topic: number) =>
  dynamic(() =>
    import("./continuity-and-differentiability/lesson").then((m) =>
      m.topic(topic),
    ),
  );
const continuity = {
  continuity: continuityLesson(1),
  "derivative-rules": continuityLesson(2),
  "special-methods": continuityLesson(3),
};
const integrationLesson = (topic: number) =>
  dynamic(() => import("./integrals/lesson").then((m) => m.topic(topic)));
const integration = {
  "anti-derivatives": integrationLesson(1),
  "substitution-and-special-integrals": integrationLesson(2),
  "partial-fractions-and-parts": integrationLesson(3),
  "definite-integrals": integrationLesson(4),
};
const equationsLesson = (topic: number) =>
  dynamic(() =>
    import("./differential-equations/lesson").then((m) => m.topic(topic)),
  );
const equations = {
  "order-degree-and-solutions": equationsLesson(1),
  "separable-equations": equationsLesson(2),
  "homogeneous-and-linear-equations": equationsLesson(3),
};
const vectorsLesson = (topic: number) =>
  dynamic(() => import("./vector-algebra/lesson").then((m) => m.topic(topic)));
const vectors = {
  "vectors-and-their-parts": vectorsLesson(1),
  "products-of-vectors": vectorsLesson(2),
};
const chanceLesson = (topic: number) =>
  dynamic(() => import("./probability/lesson").then((m) => m.topic(topic)));
const chance = {
  "conditional-probability-and-independent-events": chanceLesson(1),
  "total-probability-and-bayes-theorem": chanceLesson(2),
};
/** Topic pages, by chapter slug and by chapter id. */
export const mathematicsTopicPages: Record<
  string,
  Record<string, ComponentType>
> = {
  probability: chance,
  "math-c13": chance,
  "vector-algebra": vectors,
  "math-c10": vectors,
  "differential-equations": equations,
  "math-c09": equations,
  integrals: integration,
  "math-c07": integration,
  "continuity-and-differentiability": continuity,
  "math-c05": continuity,
  determinants: determinants,
  "math-c04": determinants,
  matrices: matrices,
  "math-c03": matrices,
  "inverse-trigonometric-functions": inverse,
  "math-c02": inverse,
  "relations-and-functions": relations,
  "math-c01": relations,
  "application-of-derivatives": derivatives,
  "math-c06": derivatives,
  "application-of-integrals": integrals,
  "math-c08": integrals,
  "three-dimensional-geometry": geometry,
  "math-c11": geometry,
  "linear-programming": programming,
  "math-c12": programming,
};
