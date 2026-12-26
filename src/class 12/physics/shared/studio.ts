import dynamic from "next/dynamic";
import { createElement } from "react";
import {
  fmt,
  type Experiment,
  type Field,
  type FormulaItem,
} from "../../chemistry/chemical-kinetics/formulas";
import {
  field,
  type Mode,
  type Variable,
} from "../../chemistry/chemical-kinetics/formulas/solver";

type Values = Record<string, number>;
/** Slider range for the graph: lowest, highest, step. */
type Range = [min: number, max: number, step: number];
/** Quantity: symbol, label with unit, starting value, slider range, domain. */
export type Quantity = [
  symbol: string,
  label: string,
  initial: number,
  range?: Range,
  domain?: Variable["domain"],
];
type Rule = [quantity: Quantity, rhs?: string, compute?: (v: Values) => number];
interface Look {
  /** Graph title when it is not simply "result vs first input". */
  graph?: string;
  /** Second curve, drawn dashed, with its name. */
  other?: Experiment["curve"];
  legend?: string;
  /** Largest useful value on the graph axis, from the other sliders. */
  limit?: Experiment["limit"];
  /** The relation only draws the shape of a graph; it is not in the syllabus. */
  sketch?: boolean;
  /** The vertical axis starts at the lowest point of the curve, not at zero. */
  zoom?: boolean;
  /** Longer form of the relation shown in the lesson. */
  formula?: string;
}

/** Calculators of one chapter. Every rule that has a formula can be solved for. */
export function studio() {
  const experiments: Experiment[] = [];
  const modes: Record<string, Mode[]> = {};

  /** The first rule is the result. The first input is the axis of the graph. */
  function relation(
    slug: string,
    sections: string,
    title: string,
    observe: string,
    rules: Rule[],
    look: Look = {},
  ) {
    const fields = rules.map(
      ([[name, label, initial, , domain], rhs, compute]) =>
        field(
          name,
          label,
          initial,
          domain ?? "positive",
          rhs ? `${name}=${rhs}` : undefined,
          compute,
        ),
    );
    const [result, ...inputs] = fields;
    if (look.formula?.startsWith(`${result.name}=`))
      result.equation = look.formula;
    modes[slug] = fields
      .filter(({ compute }) => compute)
      .map((target) => ({
        target,
        fields,
        inputs: fields.filter((entry) => entry !== target),
      }));
    const sliders = rules.slice(1).map(([[, label, initial, range]]): Field => {
      const [min, max, step] = range ?? [
        initial / 50,
        initial * 3,
        initial / 50,
      ];
      return [label, min, max, step, initial];
    });
    const curve = (...values: number[]) =>
      result.compute!(
        Object.fromEntries(inputs.map(({ name }, i) => [name, values[i]])),
      );
    const short = (label: string) => label.split(" (")[0];
    experiments.push({
      slug,
      sections: sections.split(" "),
      title,
      formula: look.formula ?? result.equation!,
      observe,
      graph:
        look.graph ?? `${short(result.label)} vs ${short(inputs[0].label)}`,
      fields: sliders,
      y: result.label,
      start: sliders[0][1],
      curve,
      other: look.other,
      legend: look.legend,
      sketch: look.sketch,
      zoom: look.zoom,
      limit: look.limit,
      explain: (...values) =>
        `${inputs[0].label}: ${fmt(values[0], 4)} · ${result.label}: ${fmt(curve(...values), 4)}`,
    });
  }

  /** Products and quotients. The inverse formulas follow from the same factors. */
  function ratio(
    slug: string,
    sections: string,
    title: string,
    observe: string,
    out: Quantity,
    top: Quantity[],
    bottom: Quantity[] = [],
    look?: Look & {
      scale?: number;
      /** The same constant in TeX: above and below the line. */
      constant?: [up: string, down?: string];
    },
  ) {
    const scale = look?.scale ?? 1;
    const [upper, lower = ""] = look?.constant ?? [""];
    const names = (list: Quantity[]) => list.map(([name]) => name).join("\\,");
    const product = (list: Quantity[], v: Values) =>
      list.reduce((total, [name]) => total * v[name], 1);
    const rule = (
      target: Quantity,
      up: Quantity[],
      down: Quantity[],
      direct: boolean,
    ): Rule => {
      const n = (direct ? upper : lower) + names(up) || "1";
      const d = (direct ? lower : upper) + names(down);
      return [
        target,
        d ? `\\frac{${n}}{${d}}` : n,
        (v) =>
          (product(up, v) * (direct ? scale : 1 / scale)) / product(down, v),
      ];
    };
    relation(
      slug,
      sections,
      title,
      observe,
      [
        rule(out, top, bottom, true),
        ...top.map((part) =>
          rule(
            part,
            [out, ...bottom],
            top.filter((entry) => entry !== part),
            false,
          ),
        ),
        ...bottom.map((part) =>
          rule(
            part,
            top,
            [out, ...bottom.filter((entry) => entry !== part)],
            true,
          ),
        ),
      ],
      look,
    );
  }

  const widgets = (): FormulaItem[] =>
    experiments.map((item) => ({
      slug: item.slug,
      title: item.title,
      category: item.graph,
      description: item.observe,
      formula: item.formula,
      component: dynamic(() =>
        import("../../chemistry/chemical-kinetics/formulas/widget").then(
          ({ Studio }) =>
            function PhysicsCalculator() {
              return createElement(Studio, { item, modes: modes[item.slug] });
            },
        ),
      ),
    }));

  return { experiments, modes, relation, ratio, widgets };
}
