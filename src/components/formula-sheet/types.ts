export interface SheetFormula {
  name: string;
  /** LaTeX */
  tex: string;
  /** Takes the whole width of its box. */
  wide?: boolean;
}
export interface SheetBox {
  title: string;
  /** Name of a shared drawing or of one of the chapter. */
  icon: string;
  /** One or two hand-written words under the drawing. */
  doodle: string;
  formulas: SheetFormula[];
}
