import { inline } from "../shared/long-tex";
import type { Question } from "../shared/exercises";
import { hill, type HillSpec } from "../shared/hill";
import { chainWay, spread, type Chain } from "./ways";

/** Question with the chain rule: the same layers for the gears and the text. */
export const chainQuestion = (
  n: number,
  topic: string,
  names: string[],
  chain: Chain,
  view: Pick<HillSpec, "x"> & Partial<HillSpec>,
  dy = chain.result,
): Question => {
  const story = hill({
    title: view.title ?? topic,
    y: chain.y,
    dy,
    panel: {
      kind: "chain",
      boxes: chain.layers.map(([f, rate], i): [string, string, string] => [
        names[i],
        f,
        rate,
      ]),
    },
    ...view,
  });
  return {
    n,
    ask: `Differentiate with respect to $x$:\n$$${chain.y}${chain.domain ? `,\\quad ${chain.domain}` : ""}$$`,
    topic,
    story,
    ways: spread(story, [chainWay(chain)]),
    answer: inline(chain.result),
  };
};
