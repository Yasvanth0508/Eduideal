/** Solves g(y) = 0 between two borders. */
export const solveFor = (
  g: (y: number) => number,
  low: number,
  high: number,
) => {
  let [a, b] = [low, high];
  const up = g(b) > g(a);
  for (let i = 0; i < 60; i++) {
    const mid = (a + b) / 2;
    if (g(mid) > 0 === up) b = mid;
    else a = mid;
  }
  return (a + b) / 2;
};
