export type BoardMarks = 1 | 2 | 3 | 4 | 5;

export type OptionLabel = "A" | "B" | "C" | "D";

/**
 * A question reproduced from a CBSE board paper or another official source.
 *
 * Lines in `question` and `answer` may contain `$inline math$`. In `answer`:
 * - `**text**` is a heading
 * - `$$...` is a displayed equation
 * - `=> text` is a final answer
 * - `OR` separates internal choices (also in `question`)
 */
export interface BoardQuestion {
  id: string;
  marks: BoardMarks;
  year: number;
  exam: "Main" | "Compartment" | "Other";
  /** Set only when it is not from a board paper, for example "NCERT Exemplar". Shown on the card. */
  source?: string;
  /** Set code and question number of every paper that carried it. */
  asked: string[];
  /** Set only when an official source names the region. */
  region?: string;
  question: string[];
  options?: string[];
  correct?: OptionLabel;
  answer: string[];
}

export interface BoardSection {
  slug: string;
  letter: string;
  title: string;
  marks: BoardMarks;
}

export const BOARD_SECTIONS: BoardSection[] = [
  { slug: "mcq", letter: "A", title: "Multiple Choice Questions", marks: 1 },
  { slug: "2-marks", letter: "B", title: "Very Short Answer", marks: 2 },
  { slug: "3-marks", letter: "C", title: "Short Answer", marks: 3 },
  { slug: "4-marks", letter: "D", title: "Case-Based Questions", marks: 4 },
  { slug: "5-marks", letter: "E", title: "Long Answer", marks: 5 },
];
