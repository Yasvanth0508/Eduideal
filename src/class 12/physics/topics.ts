import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { physicsChapters } from "./chapters";

type Lesson = (topic: number) => Promise<ComponentType>;

/** One lazy lesson file per chapter. */
const lessons: Record<string, Lesson> = {
  "electric-charges-and-fields": (n) =>
    import("./electric-charges-and-fields/lesson").then((m) => m.topic(n)),
  "current-electricity": (n) =>
    import("./current-electricity/lesson").then((m) => m.topic(n)),
  "electrostatic-potential-and-capacitance": (n) =>
    import("./electrostatic-potential-and-capacitance/lesson").then((m) =>
      m.topic(n),
    ),
  "moving-charges-and-magnetism": (n) =>
    import("./moving-charges-and-magnetism/lesson").then((m) => m.topic(n)),
  "magnetism-and-matter": (n) =>
    import("./magnetism-and-matter/lesson").then((m) => m.topic(n)),
  "electromagnetic-induction": (n) =>
    import("./electromagnetic-induction/lesson").then((m) => m.topic(n)),
  "alternating-current": (n) =>
    import("./alternating-current/lesson").then((m) => m.topic(n)),
  "electromagnetic-waves": (n) =>
    import("./electromagnetic-waves/lesson").then((m) => m.topic(n)),
  "ray-optics-and-optical-instruments": (n) =>
    import("./ray-optics-and-optical-instruments/lesson").then((m) =>
      m.topic(n),
    ),
  "wave-optics": (n) => import("./wave-optics/lesson").then((m) => m.topic(n)),
  "dual-nature-of-radiation-and-matter": (n) =>
    import("./dual-nature-of-radiation-and-matter/lesson").then((m) =>
      m.topic(n),
    ),
  nuclei: (n) => import("./nuclei/lesson").then((m) => m.topic(n)),
  "semiconductor-electronics": (n) =>
    import("./semiconductor-electronics/lesson").then((m) => m.topic(n)),
  atoms: (n) => import("./atoms/lesson").then((m) => m.topic(n)),
};

/** Topic pages of every chapter, by chapter slug and by chapter id. */
export const physicsTopicPages: Record<
  string,
  Record<string, ComponentType>
> = Object.fromEntries(
  physicsChapters.flatMap(({ id, slug, topics }) => {
    const pages = Object.fromEntries(
      topics.map((topic) => [
        topic.slug,
        dynamic(() => lessons[slug](topic.order)),
      ]),
    );
    return [
      [slug, pages],
      [id, pages],
    ];
  }),
);
