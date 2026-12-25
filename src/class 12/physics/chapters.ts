import { TopicContent } from "@/types/content";

export interface TopicItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  loader?: () => Promise<TopicContent> | TopicContent;
}

export interface ChapterItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  topics: TopicItem[];
}

function chapter(
  order: number,
  slug: string,
  title: string,
  topics: [slug: string, title: string][],
): ChapterItem {
  const unit = String(order).padStart(2, "0");
  return {
    id: `phys-c${unit}`,
    slug,
    title,
    order,
    description: `Unit - ${unit}: ${title}`,
    topics: topics.map(([topicSlug, topicTitle], i) => ({
      id: `phys-c${unit}-t${String(i + 1).padStart(2, "0")}`,
      slug: topicSlug,
      title: topicTitle,
      order: i + 1,
    })),
  };
}

export const physicsChapters: ChapterItem[] = [
  chapter(3, "current-electricity", "Current Electricity", [
    ["electric-current", "Electric Current and Number of Electrons"],
    ["ohms-law-and-resistance", "Ohm's Law and Resistance"],
    [
      "resistivity-and-conductivity",
      "Resistivity, Current Density, Conductance and Conductivity",
    ],
    [
      "resistors-and-colour-code",
      "Vector Form of Ohm's Law, Types of Resistors and Colour Code",
    ],
    [
      "drift-velocity-and-mobility",
      "Drift Velocity, Relaxation Time, Thermal Velocity and Mobility",
    ],
    [
      "temperature-and-ohmic-conductors",
      "Resistivity, Temperature Dependence and Ohmic/Non-Ohmic Conductors",
    ],
    [
      "emf-and-internal-resistance",
      "emf, Internal Resistance, Terminal Voltage and Resistances in Series and Parallel",
    ],
    ["kirchhoffs-laws-and-cells", "Kirchhoff's Laws and Combination of Cells"],
    [
      "electric-power-and-energy",
      "Heating Effect of Current, Electric Power and Electric Energy",
    ],
    ["wheatstone-bridge", "Wheatstone Bridge and Numerical Problems"],
  ]),
  // more chapters
];

export default physicsChapters;
