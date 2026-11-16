"use client";

import React, { useState } from "react";
import {
  FlaskConical,
  Grid3X3,
  Atom,
  Brain,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";
import "./SolutionsClassifier.css";

export interface SolutionItem {
  type: string;
  solute: string;
  solvent: string;
  example: string;
  explanation: string;
}

const solutions: SolutionItem[] = [
  {
    type: "Gas in gas",
    solute: "Gas",
    solvent: "Gas",
    example: "Oxygen in nitrogen",
    explanation: "Oxygen gas is dissolved in nitrogen gas.",
  },
  {
    type: "Liquid in gas",
    solute: "Liquid",
    solvent: "Gas",
    example: "Chloroform in nitrogen",
    explanation: "Liquid chloroform is mixed with nitrogen gas.",
  },
  {
    type: "Solid in gas",
    solute: "Solid",
    solvent: "Gas",
    example: "Camphor in nitrogen",
    explanation: "Solid camphor is present in nitrogen gas.",
  },
  {
    type: "Gas in liquid",
    solute: "Gas",
    solvent: "Liquid",
    example: "Oxygen in water",
    explanation: "Oxygen gas dissolves in liquid water.",
  },
  {
    type: "Liquid in liquid",
    solute: "Liquid",
    solvent: "Liquid",
    example: "Ethanol in water",
    explanation: "Liquid ethanol mixes with liquid water.",
  },
  {
    type: "Solid in liquid",
    solute: "Solid",
    solvent: "Liquid",
    example: "Glucose in water",
    explanation: "Solid glucose dissolves in liquid water.",
  },
  {
    type: "Gas in solid",
    solute: "Gas",
    solvent: "Solid",
    example: "Hydrogen in palladium",
    explanation: "Hydrogen gas dissolves in solid palladium.",
  },
  {
    type: "Liquid in solid",
    solute: "Liquid",
    solvent: "Solid",
    example: "Mercury with sodium",
    explanation: "Liquid mercury combines with solid sodium.",
  },
  {
    type: "Solid in solid",
    solute: "Solid",
    solvent: "Solid",
    example: "Copper in gold",
    explanation: "Solid copper is mixed with solid gold.",
  },
];

const quizQuestions = [
  {
    example: "Oxygen in water",
    correct: "Gas in liquid",
    options: [
      "Gas in gas",
      "Gas in liquid",
      "Liquid in gas",
      "Solid in liquid",
    ],
    explanation: "Oxygen is a gas. Water is a liquid.",
  },
  {
    example: "Glucose in water",
    correct: "Solid in liquid",
    options: [
      "Solid in liquid",
      "Liquid in liquid",
      "Gas in liquid",
      "Solid in solid",
    ],
    explanation: "Glucose is a solid and water is a liquid.",
  },
  {
    example: "Hydrogen in palladium",
    correct: "Gas in solid",
    options: [
      "Gas in liquid",
      "Gas in solid",
      "Liquid in solid",
      "Gas in gas",
    ],
    explanation: "Hydrogen is a gas and palladium is a solid.",
  },
  {
    example: "Ethanol in water",
    correct: "Liquid in liquid",
    options: [
      "Liquid in gas",
      "Gas in liquid",
      "Liquid in liquid",
      "Solid in liquid",
    ],
    explanation: "Both ethanol and water are liquids.",
  },
  {
    example: "Copper in gold",
    correct: "Solid in solid",
    options: [
      "Gas in solid",
      "Liquid in solid",
      "Solid in solid",
      "Solid in liquid",
    ],
    explanation: "Both copper and gold are solids.",
  },
];

type PhysicalState = "Gas" | "Liquid" | "Solid";

function ParticleDiagram({ state, color }: { state: PhysicalState; color: string }) {
  const particles: Record<PhysicalState, [number, number][]> = {
    Gas: [
      [13, 15], [75, 12], [45, 35],
      [88, 60], [19, 70], [63, 75], [95, 25],
    ],
    Liquid: [
      [15, 48], [30, 53], [45, 43],
      [60, 51], [76, 44], [91, 53],
      [20, 68], [39, 70], [58, 68],
      [78, 69], [92, 71],
    ],
    Solid: [
      [17, 18], [39, 18], [61, 18], [83, 18],
      [17, 42], [39, 42], [61, 42], [83, 42],
      [17, 66], [39, 66], [61, 66], [83, 66],
    ],
  };

  return (
    <svg
      viewBox="0 0 110 85"
      className="particle-svg"
      role="img"
      aria-label={`${state} particle arrangement`}
    >
      {(particles[state] || []).map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r="5"
          fill={color}
        />
      ))}
    </svg>
  );
}

export function SolutionsClassifier() {
  const [mode, setMode] = useState<"explore" | "visual" | "quiz">("explore");
  const [selected, setSelected] = useState(0);

  const [solute, setSolute] = useState<PhysicalState>("Gas");
  const [solvent, setSolvent] = useState<PhysicalState>("Gas");

  const [questionIndex, setQuestionIndex] = useState(0);
  const [choice, setChoice] = useState(-1);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const current = solutions[selected];

  const visualResult = solutions.find(
    (item) => item.solute === solute && item.solvent === solvent
  ) || solutions[0];

  const question = quizQuestions[questionIndex];

  const selectMode = (newMode: "explore" | "visual" | "quiz") => {
    setMode(newMode);
  };

  const handleAnswer = (index: number) => {
    if (answered) return;

    setChoice(index);
    setAnswered(true);

    if (question.options[index] === question.correct) {
      setScore((previous) => previous + 1);
    }
  };

  const nextQuestion = () => {
    setQuestionIndex((previous) => previous + 1);
    setChoice(-1);
    setAnswered(false);
  };

  const restartQuiz = () => {
    setQuestionIndex(0);
    setChoice(-1);
    setScore(0);
    setAnswered(false);
  };

  return (
    <div className="sc-wrapper shadow-xs">
      {/* HEADER */}
      <header className="sc-header">
        <div>
          <span className="sc-brand">
            LEARNOVA / CHEMISTRY
          </span>
          <h1>Types of Solutions</h1>
          <p>Class 12 · Chapter 1</p>
        </div>

        <div className="sc-header-icon">
          <FlaskConical size={28} />
        </div>
      </header>

      <div className="sc-divider" />

      {/* INTRODUCTION */}
      <section className="sc-intro">
        <h2>Classification of solutions</h2>
        <p>
          A solution can be classified based on the physical states of its solute and solvent.
        </p>
      </section>

      {/* NAVIGATION TABS */}
      <nav className="sc-tabs">
        <button
          className={mode === "explore" ? "active" : ""}
          onClick={() => selectMode("explore")}
        >
          <Grid3X3 size={17} />
          <span>Explore</span>
        </button>

        <button
          className={mode === "visual" ? "active" : ""}
          onClick={() => selectMode("visual")}
        >
          <Atom size={17} />
          <span>Visualize</span>
        </button>

        <button
          className={mode === "quiz" ? "active" : ""}
          onClick={() => selectMode("quiz")}
        >
          <Brain size={17} />
          <span>Quiz</span>
        </button>
      </nav>

      {/* EXPLORE MODE */}
      {mode === "explore" && (
        <section className="sc-section">
          <div className="sc-section-heading">
            <h2>Interactive 3 × 3 matrix</h2>
            <span className="sc-badge">9 Types</span>
          </div>

          <p className="sc-muted">
            Select a cell to discover the solution type.
          </p>

          <div className="sc-matrix">
            <div className="sc-axis-label">
              SOLVENT →
            </div>

            <div className="sc-grid">
              <div className="sc-cell sc-empty">
                SOLUTE ↓
              </div>

              {(["Gas", "Liquid", "Solid"] as const).map((state) => (
                <div className="sc-cell sc-column" key={state}>
                  {state}
                </div>
              ))}

              {(["Gas", "Liquid", "Solid"] as const).map((row, rowIndex) => (
                <React.Fragment key={row}>
                  <div className="sc-cell sc-row">
                    {row}
                  </div>

                  {solutions
                    .slice(rowIndex * 3, rowIndex * 3 + 3)
                    .map((item, columnIndex) => {
                      const index = rowIndex * 3 + columnIndex;

                      return (
                        <button
                          key={item.type}
                          type="button"
                          className={`sc-cell sc-solution-cell ${
                            selected === index ? "selected" : ""
                          }`}
                          onClick={() => setSelected(index)}
                        >
                          <FlaskConical size={20} />
                          <span>{item.type}</span>
                          {selected === index && (
                            <small>Selected</small>
                          )}
                        </button>
                      );
                    })}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* SELECTED SOLUTION DETAIL */}
          <div className="sc-result">
            <div className="sc-result-top">
              <span className="sc-badge">
                Solution {selected + 1} / 9
              </span>
              <span className="sc-muted">
                Selected combination
              </span>
            </div>

            <h2>{current.type}</h2>

            <div className="sc-example">
              <span>EXAMPLE</span>
              <h3>{current.example}</h3>
            </div>

            <div className="sc-state-grid">
              <div>
                <span>SOLUTE</span>
                <h3>{current.solute}</h3>
                <p>Substance being dissolved</p>
              </div>

              <div>
                <span>SOLVENT</span>
                <h3>{current.solvent}</h3>
                <p>Substance that dissolves solute</p>
              </div>
            </div>

            <h4>Understand in simple English</h4>
            <p className="sc-description">
              {current.explanation}
            </p>

            <div className="sc-controls">
              <button
                type="button"
                className="sc-outline-btn"
                disabled={selected === 0}
                onClick={() => setSelected((previous) => previous - 1)}
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <button
                type="button"
                className="sc-primary-btn"
                disabled={selected === 8}
                onClick={() => setSelected((previous) => previous + 1)}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* VISUALIZE MODE */}
      {mode === "visual" && (
        <section className="sc-section">
          <h2>Build a solution</h2>
          <p className="sc-muted">
            Change the physical states and observe the particle arrangements.
          </p>

          <div className="sc-selector">
            <label>Select solute state</label>
            <div className="sc-segmented">
              {(["Gas", "Liquid", "Solid"] as const).map((state) => (
                <button
                  key={state}
                  type="button"
                  className={solute === state ? "active" : ""}
                  onClick={() => setSolute(state)}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>

          <div className="sc-selector">
            <label>Select solvent state</label>
            <div className="sc-segmented">
              {(["Gas", "Liquid", "Solid"] as const).map((state) => (
                <button
                  key={state}
                  type="button"
                  className={solvent === state ? "active" : ""}
                  onClick={() => setSolvent(state)}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>

          <div className="sc-result">
            <h2>Particle visualization</h2>

            <div className="sc-particle-grid">
              <div className="sc-particle-card">
                <h4>Solute: {solute}</h4>
                <ParticleDiagram
                  state={solute}
                  color="#C0222E"
                />
              </div>

              <div className="sc-particle-card">
                <h4>Solvent: {solvent}</h4>
                <ParticleDiagram
                  state={solvent}
                  color="#555555"
                />
              </div>
            </div>

            <p className="sc-muted">
              Conceptual particle representation; not to scale.
            </p>

            <div className="sc-divider" />

            <span className="sc-badge">
              Classification result
            </span>

            <h2 className="sc-large-result">
              {solute} in {solvent.toLowerCase()}
            </h2>

            <p className="sc-muted">
              Solute: {solute} · Solvent: {solvent}
            </p>

            <h3>{visualResult.example}</h3>

            <p className="sc-description">
              {visualResult.explanation}
            </p>
          </div>
        </section>
      )}

      {/* QUIZ MODE */}
      {mode === "quiz" && (
        <section className="sc-section">
          <div className="sc-section-heading">
            <h2>Test your knowledge</h2>
            <span className="sc-badge">Quiz</span>
          </div>

          <div className="sc-quiz-info">
            <span>
              Question {questionIndex + 1} of 5
            </span>
            <span>Score: {score}/5</span>
          </div>

          <div className="sc-progress">
            <div
              style={{
                width: `${
                  ((questionIndex + (answered ? 1 : 0)) / 5) * 100
                }%`,
              }}
            />
          </div>

          <div className="sc-result">
            <span className="sc-brand">
              IDENTIFY THE SOLUTION TYPE
            </span>

            <h2 className="sc-quiz-question">
              {question.example}
            </h2>

            <p className="sc-muted">
              Which of the following is the correct classification?
            </p>

            <div className="sc-options">
              {question.options.map((option, index) => {
                const isCorrect = option === question.correct;
                const isSelected = choice === index;

                let className = "";

                if (answered && isCorrect) {
                  className = "correct";
                } else if (answered && isSelected) {
                  className = "incorrect";
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={answered}
                    className={`sc-option ${className}`}
                    onClick={() => handleAnswer(index)}
                  >
                    <span className="font-bold">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    <span>{option}</span>

                    {answered && isCorrect && (
                      <CheckCircle2 size={19} className="text-emerald-600 flex-shrink-0" />
                    )}

                    {answered && isSelected && !isCorrect && (
                      <XCircle size={19} className="text-[#C0222E] flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="sc-feedback">
                <h3
                  className={
                    question.options[choice] === question.correct
                      ? "feedback-correct"
                      : "feedback-incorrect"
                  }
                >
                  {question.options[choice] === question.correct
                    ? "Correct!"
                    : "Incorrect!"}
                </h3>

                <strong>
                  Correct answer: {question.correct}
                </strong>
                <p>{question.explanation}</p>
              </div>
            )}

            {answered && questionIndex < 4 && (
              <button
                type="button"
                className="sc-primary-btn sc-full-btn"
                onClick={nextQuestion}
              >
                <span>Next question</span>
                <ChevronRight size={17} />
              </button>
            )}

            {answered && questionIndex === 4 && (
              <div className="sc-completed">
                <h2>Quiz completed!</h2>
                <h1>{score}/5</h1>
                <button
                  type="button"
                  className="sc-primary-btn sc-full-btn"
                  onClick={restartQuiz}
                >
                  <RotateCcw size={16} />
                  <span>Restart quiz</span>
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* LEARNING TIP */}
      <footer className="sc-footer">
        <Lightbulb size={21} className="flex-shrink-0" />
        <div>
          <strong>Remember this rule</strong>
          <p>
            The physical state of the solute comes first, followed by the physical state of the solvent.
          </p>
        </div>
      </footer>

      <div className="sc-watermark">
        LEARNOVA · INTERACTIVE CHEMISTRY LEARNING
      </div>
    </div>
  );
}

export default SolutionsClassifier;
