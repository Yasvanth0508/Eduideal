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

export const physicsChapters: ChapterItem[] = [
  {
    id: "phy-c01",
    slug: "electric-charges-and-fields",
    title: "Electric Charges and Fields",
    order: 1,
    description: "Unit - 01: Electric Charges and Fields",
    topics: [
      {
        id: "phy-c01-t01",
        slug: "electric-charge-its-units-and-types-of-charge",
        title: "Electric Charge, its Units and Types of Charge",
        order: 1,
      },
      {
        id: "phy-c01-t02",
        slug: "fundamental-law-of-electrostatics-classification-of-materials-and-methods-of-charging",
        title:
          "Fundamental Law of Electrostatics, Classification of Materials and Methods of Charging",
        order: 2,
      },
      {
        id: "phy-c01-t03",
        slug: "difference-between-charge-and-mass-and-basic-properties-of-electric-charge",
        title:
          "Difference between Charge and Mass, and Basic Properties of Electric Charge",
        order: 3,
      },
      {
        id: "phy-c01-t04",
        slug: "coulombs-law",
        title: "Coulomb's Law",
        order: 4,
      },
      {
        id: "phy-c01-t05",
        slug: "dielectric-constant-permittivity-and-comparison-of-electrostatic-and-other-forces",
        title:
          "Dielectric Constant, Permittivity and Comparison of Electrostatic and Other Forces",
        order: 5,
      },
      {
        id: "phy-c01-t06",
        slug: "principle-of-superposition",
        title: "Principle of Superposition",
        order: 6,
      },
      {
        id: "phy-c01-t07",
        slug: "electric-field-and-electric-field-intensity",
        title: "Electric Field and Electric Field Intensity",
        order: 7,
      },
      {
        id: "phy-c01-t08",
        slug: "electric-field-lines-and-force-due-to-a-continuous-charge-distribution",
        title:
          "Electric Field Lines and Force due to a Continuous Charge Distribution",
        order: 8,
      },
      {
        id: "phy-c01-t09",
        slug: "electric-dipole",
        title: "Electric Dipole",
        order: 9,
      },
      {
        id: "phy-c01-t10",
        slug: "electric-flux-gausss-theorem-and-its-applications",
        title: "Electric Flux, Gauss's Theorem and its Applications",
        order: 10,
      },
    ],
  },
];

export default physicsChapters;
