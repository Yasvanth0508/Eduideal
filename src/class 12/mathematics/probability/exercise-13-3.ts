import { withModels, type Question } from "../shared/exercises";
import { bayes } from "./bayes";
import { crowd } from "./2d-frames/crowd";
import { tree, type Leaf } from "./2d-frames/tree";
import { bagsModel, schoolModel } from "./3d-models/stories";
import { make, question } from "./ways";

const x = String.raw;
/** Two leaves: the given result and the other one. */
const two = (
  yes: [name: string, show: string, value: number, product: string],
  no: [name: string, show: string, value: number, product: string],
): Leaf[] => [
  { name: yes[0], p: [yes[1], yes[2]], hit: true, product: yes[3] },
  { name: no[0], p: [no[1], no[2]], hit: false, product: no[3] },
];

export const questions133: Question[] = withModels(
  [
    question({
      n: 1,
      ask: "An urn contains $5$ red and $5$ black balls. A ball is drawn at random, its colour is noted and is returned to the urn. Moreover, $2$ additional balls of the colour drawn are put in the urn and then a ball is drawn at random. What is the probability that the second ball is red?",
      topic: "The urn changes after the first ball",
      story: tree({
        title: "Two more balls of the same colour",
        branches: [
          {
            name: "first red",
            icon: { kind: "bag", red: 7, black: 5 },
            p: ["1/2", 1 / 2],
            leaves: two(
              ["second red", "7/12", 7 / 12, "7/24"],
              ["second black", "5/12", 5 / 12, "5/24"],
            ),
          },
          {
            name: "first black",
            icon: { kind: "bag", red: 5, black: 7 },
            p: ["1/2", 1 / 2],
            leaves: two(
              ["second red", "5/12", 5 / 12, "5/24"],
              ["second black", "7/12", 7 / 12, "7/24"],
            ),
          },
        ],
        hit: "second ball red",
        sum: ["1/2", 1 / 2],
        result: ["1/2", 1 / 2],
        note: "First 5 red and 5 black balls. After the first ball two more balls of its colour come into the urn.",
        end: "7/24 + 5/24 = 12/24 = 1/2.",
      }),
      ways: make(
        "Add both ways",
        "The first ball is red or black. Both ways can end with a red ball.",
        ["total"],
        [
          ["A", "the second ball is red"],
          ["E_1", "the first ball is red"],
          ["E_2", "the first ball is black"],
        ],
        [
          [
            "First ball red",
            x`Then $7$ red of $12$ balls:
$$\frac12\cdot\frac{7}{12} = \frac{7}{24}$$`,
          ],
          [
            "First ball black",
            x`Then $5$ red of $12$ balls:
$$\frac12\cdot\frac{5}{12} = \frac{5}{24}$$`,
          ],
          ["Add", x`$$\frac{7}{24}+\frac{5}{24} = \frac{12}{24} = \frac12$$`],
        ],
        [
          [
            "First ball",
            x`$5$ of $10$ balls are red:
$$P(E_1) = \frac12,\quad P(E_2) = \frac12$$`,
          ],
          [
            "After a red ball",
            x`The ball goes back, and $2$ more red balls come. Now $7$ red and $5$ black balls:
$$P(A\mid E_1) = \frac{7}{12}$$`,
          ],
          [
            "After a black ball",
            x`Now $5$ red and $7$ black balls:
$$P(A\mid E_2) = \frac{5}{12}$$`,
          ],
          [
            "Multiply along each way",
            x`$$\frac12\cdot\frac{7}{12} = \frac{7}{24}$$
$$\frac12\cdot\frac{5}{12} = \frac{5}{24}$$`,
          ],
          [
            "Add both ways",
            x`$$P(A) = \frac{7}{24}+\frac{5}{24} = \frac{12}{24} = \frac12$$`,
          ],
        ],
      ),
      answer: x`$\frac12$`,
    }),
    question({
      n: 2,
      ask: "A bag contains $4$ red and $4$ black balls, another bag contains $2$ red and $6$ black balls. One of the two bags is selected at random and a ball is drawn from the bag which is found to be red. Find the probability that the ball is drawn from the first bag.",
      topic: "From which bag is the red ball?",
      story: tree({
        title: "Two bags, one red ball",
        branches: [
          {
            name: "bag I",
            icon: { kind: "bag", red: 4, black: 4 },
            p: ["1/2", 1 / 2],
            leaves: two(
              ["red ball", "4/8", 1 / 2, "1/2 · 1/2 = 1/4"],
              ["black ball", "4/8", 1 / 2, "1/4"],
            ),
          },
          {
            name: "bag II",
            icon: { kind: "bag", red: 2, black: 6 },
            p: ["1/2", 1 / 2],
            leaves: two(
              ["red ball", "2/8", 1 / 4, "1/2 · 1/4 = 1/8"],
              ["black ball", "6/8", 3 / 4, "3/8"],
            ),
          },
        ],
        hit: "red ball",
        asked: 0,
        sum: ["3/8", 3 / 8],
        result: ["2/3", 2 / 3],
        note: "First choose a bag, each with 1/2. Then draw a ball.",
        end: "The bar shows all ways to a red ball. Bag I has 2/3 of it.",
      }),
      ways: bayes({
        event: "the ball is red",
        routes: [
          {
            letter: "E_1",
            meaning: "first bag",
            p: x`\frac12`,
            q: x`\frac48`,
            product: x`\frac14`,
          },
          {
            letter: "E_2",
            meaning: "second bag",
            p: x`\frac12`,
            q: x`\frac28`,
            product: x`\frac18`,
          },
        ],
        notes: ["$4$ of $8$ balls are red.", "$2$ of $8$ balls are red."],
        asked: 0,
        sum: x`\frac14+\frac18 = \frac38`,
        result: x`\frac14\div\frac38 = \frac23`,
      }),
      answer: x`$\frac23$`,
    }),
    question({
      n: 3,
      ask: x`Of the students in a college, it is known that $60\%$ reside in hostel and $40\%$ are day scholars (not residing in hostel). Previous year results report that $30\%$ of all students who reside in hostel attain $A$ grade and $20\%$ of day scholars attain $A$ grade in their annual examination. At the end of the year, one student is chosen at random from the college and he has an $A$ grade, what is the probability that the student is a hostlier?`,
      topic: "Hostel or at home?",
      story: tree({
        title: "A student with an A grade",
        branches: [
          {
            name: "hostel",
            icon: { kind: "house", on: true },
            p: ["0.6", 0.6],
            leaves: two(
              ["A grade", "0.3", 0.3, "0.6 · 0.3 = 0.18"],
              ["other grade", "0.7", 0.7, "0.42"],
            ),
          },
          {
            name: "day scholar",
            icon: { kind: "house", on: false },
            p: ["0.4", 0.4],
            leaves: two(
              ["A grade", "0.2", 0.2, "0.4 · 0.2 = 0.08"],
              ["other grade", "0.8", 0.8, "0.32"],
            ),
          },
        ],
        hit: "A grade",
        asked: 0,
        sum: ["0.26", 0.26],
        result: ["9/13", 9 / 13],
        note: "60 % live in the hostel, 40 % come from home.",
        end: "The bar shows all students with an A grade. 9/13 of them live in the hostel.",
      }),
      ways: bayes({
        event: "the student has an A grade",
        routes: [
          {
            letter: "E_1",
            meaning: "student from the hostel",
            p: "0.6",
            q: "0.3",
            product: "0.18",
          },
          {
            letter: "E_2",
            meaning: "day scholar",
            p: "0.4",
            q: "0.2",
            product: "0.08",
          },
        ],
        notes: [
          x`$60\%$ live in the hostel, and $30\%$ of them have an A grade.`,
          x`$40\%$ are day scholars, and $20\%$ of them have an A grade.`,
        ],
        asked: 0,
        sum: "0.18+0.08 = 0.26",
        result: x`\frac{0.18}{0.26} = \frac{18}{26} = \frac{9}{13}`,
      }),
      answer: x`$\frac{9}{13}$`,
    }),
    question({
      n: 4,
      ask: x`In answering a question on a multiple choice test, a student either knows the answer or guesses. Let $\frac34$ be the probability that he knows the answer and $\frac14$ be the probability that he guesses. Assuming that a student who guesses at the answer will be correct with probability $\frac14$. What is the probability that the student knows the answer given that he answered it correctly?`,
      topic: "Did he know it or guess it?",
      story: tree({
        title: "The answer is correct",
        branches: [
          {
            name: "knows it",
            icon: { kind: "kid", i: 0 },
            p: ["3/4", 3 / 4],
            leaves: two(
              ["correct", "1", 1, "3/4 · 1 = 3/4"],
              ["wrong", "0", 0, "0"],
            ),
          },
          {
            name: "guesses",
            icon: { kind: "kid", i: 1 },
            p: ["1/4", 1 / 4],
            leaves: two(
              ["correct", "1/4", 1 / 4, "1/4 · 1/4 = 1/16"],
              ["wrong", "3/4", 3 / 4, "3/16"],
            ),
          },
        ],
        hit: "correct answer",
        asked: 0,
        sum: ["13/16", 13 / 16],
        result: ["12/13", 12 / 13],
        note: "Who knows the answer is always right. Who guesses is right with 1/4.",
        end: "The bar shows all correct answers. In 12 of 13 cases he really knows it.",
      }),
      ways: bayes({
        event: "the answer is correct",
        routes: [
          {
            letter: "E_1",
            meaning: "he knows the answer",
            p: x`\frac34`,
            q: "1",
            product: x`\frac34`,
          },
          {
            letter: "E_2",
            meaning: "he guesses",
            p: x`\frac14`,
            q: x`\frac14`,
            product: x`\frac{1}{16}`,
          },
        ],
        notes: [
          "If he knows it, the answer is certainly correct: probability $1$.",
          x`If he guesses, he is right with $\frac14$.`,
        ],
        asked: 0,
        sum: x`\frac{12}{16}+\frac{1}{16} = \frac{13}{16}`,
        result: x`\frac34\div\frac{13}{16} = \frac{12}{13}`,
      }),
      answer: x`$\frac{12}{13}$`,
    }),
    question({
      n: 5,
      ask: x`A laboratory blood test is $99\%$ effective in detecting a certain disease when it is in fact, present. However, the test also yields a false positive result for $0.5\%$ of the healthy person tested (i.e. if a healthy person is tested, then, with probability $0.005$, the test will imply he has the disease). If $0.1$ percent of the population actually has the disease, what is the probability that a person has the disease given that his test result is positive?`,
      topic: "A positive test is not the disease",
      story: tree({
        title: "The test is positive",
        branches: [
          {
            name: "ill",
            icon: { kind: "kid", i: 1 },
            p: ["0.001", 0.001],
            leaves: two(
              ["positive", "0.99", 0.99, "0.00099"],
              ["negative", "0.01", 0.01, "0.00001"],
            ),
          },
          {
            name: "healthy",
            icon: { kind: "kid", i: 2 },
            p: ["0.999", 0.999],
            leaves: two(
              ["positive", "0.005", 0.005, "0.004995"],
              ["negative", "0.995", 0.995, "0.994005"],
            ),
          },
        ],
        hit: "positive test",
        asked: 0,
        sum: ["0.005985", 0.005985],
        result: ["22/133", 22 / 133],
        note: "Only 1 of 1000 people is ill. Almost all are healthy.",
        end: "Most positive tests come from healthy people, because there are so many of them. Only 22 of 133 are really ill.",
      }),
      ways: bayes({
        event: "the test is positive",
        routes: [
          {
            letter: "E_1",
            meaning: "the person has the disease",
            p: "0.001",
            q: "0.99",
            product: "0.00099",
          },
          {
            letter: "E_2",
            meaning: "the person is healthy",
            p: "0.999",
            q: "0.005",
            product: "0.004995",
          },
        ],
        notes: [
          x`$0.1\%$ is $0.001$. The test finds $99\%$ of the ill people.`,
          x`$0.5\%$ is $0.005$. So often the test is wrong for a healthy person.`,
        ],
        asked: 0,
        sum: "0.00099+0.004995 = 0.005985",
        result: x`\frac{0.00099}{0.005985} = \frac{990}{5985} = \frac{22}{133}`,
      }),
      answer: x`$\frac{22}{133}$`,
    }),
    question({
      n: 6,
      ask: x`There are three coins. One is a two headed coin (having head on both faces), another is a biased coin that comes up heads $75\%$ of the time and third is an unbiased coin. One of the three coins is chosen at random and tossed, it shows heads, what is the probability that it was the two headed coin?`,
      topic: "Which coin was it?",
      story: tree({
        title: "The coin shows head",
        branches: [
          {
            name: "two heads",
            icon: { kind: "coin", side: "H" },
            p: ["1/3", 1 / 3],
            leaves: two(["head", "1", 1, "1/3"], ["tail", "0", 0, "0"]),
          },
          {
            name: "biased",
            icon: { kind: "coin", side: "H" },
            p: ["1/3", 1 / 3],
            leaves: two(
              ["head", "3/4", 3 / 4, "1/4"],
              ["tail", "1/4", 1 / 4, "1/12"],
            ),
          },
          {
            name: "fair",
            icon: { kind: "coin", side: "T" },
            p: ["1/3", 1 / 3],
            leaves: two(
              ["head", "1/2", 1 / 2, "1/6"],
              ["tail", "1/2", 1 / 2, "1/6"],
            ),
          },
        ],
        hit: "head",
        asked: 0,
        sum: ["3/4", 3 / 4],
        result: ["4/9", 4 / 9],
        note: "Choose one of three coins, each with 1/3. Then toss it.",
        end: "The bar shows all ways to a head. The coin with two heads has 4/9 of it.",
      }),
      ways: bayes({
        event: "the coin shows head",
        routes: [
          {
            letter: "E_1",
            meaning: "coin with two heads",
            p: x`\frac13`,
            q: "1",
            product: x`\frac13`,
          },
          {
            letter: "E_2",
            meaning: "biased coin",
            p: x`\frac13`,
            q: x`\frac34`,
            product: x`\frac14`,
          },
          {
            letter: "E_3",
            meaning: "unbiased coin",
            p: x`\frac13`,
            q: x`\frac12`,
            product: x`\frac16`,
          },
        ],
        notes: [
          "It always shows head.",
          x`$75\%$ is $\frac34$.`,
          x`A fair coin shows head with $\frac12$.`,
        ],
        asked: 0,
        sum: x`\frac{4}{12}+\frac{3}{12}+\frac{2}{12} = \frac{9}{12} = \frac34`,
        result: x`\frac13\div\frac34 = \frac49`,
      }),
      answer: x`$\frac49$`,
    }),
    question({
      n: 7,
      ask: "An insurance company insured $2000$ scooter drivers, $4000$ car drivers and $6000$ truck drivers. The probability of an accidents are $0.01$, $0.03$ and $0.15$ respectively. One of the insured persons meets with an accident. What is the probability that he is a scooter driver?",
      topic: "Scooter, car or truck?",
      story: tree({
        title: "A driver has an accident",
        branches: [
          {
            name: "scooter",
            icon: { kind: "wheels", type: "scooter" },
            p: ["1/6", 1 / 6],
            leaves: two(
              ["accident", "0.01", 0.01, "1/600"],
              ["no accident", "0.99", 0.99, "99/600"],
            ),
          },
          {
            name: "car",
            icon: { kind: "wheels", type: "car" },
            p: ["1/3", 1 / 3],
            leaves: two(
              ["accident", "0.03", 0.03, "6/600"],
              ["no accident", "0.97", 0.97, "194/600"],
            ),
          },
          {
            name: "truck",
            icon: { kind: "wheels", type: "truck" },
            p: ["1/2", 1 / 2],
            leaves: two(
              ["accident", "0.15", 0.15, "45/600"],
              ["no accident", "0.85", 0.85, "255/600"],
            ),
          },
        ],
        hit: "accident",
        asked: 0,
        sum: ["52/600", 52 / 600],
        result: ["1/52", 1 / 52],
        note: "12000 drivers: 2000 scooters, 4000 cars and 6000 trucks.",
        end: "The bar shows all accidents. Only 1 of 52 belongs to a scooter driver.",
      }),
      ways: bayes({
        event: "the driver has an accident",
        before: [["All drivers together", "$$2000+4000+6000 = 12000$$"]],
        routes: [
          {
            letter: "E_1",
            meaning: "scooter driver",
            p: x`\frac16`,
            q: "0.01",
            product: x`\frac{1}{600}`,
          },
          {
            letter: "E_2",
            meaning: "car driver",
            p: x`\frac13`,
            q: "0.03",
            product: x`\frac{6}{600}`,
          },
          {
            letter: "E_3",
            meaning: "truck driver",
            p: x`\frac12`,
            q: "0.15",
            product: x`\frac{45}{600}`,
          },
        ],
        notes: [
          x`$2000$ of $12000$ is $\frac16$.`,
          x`$4000$ of $12000$ is $\frac13$.`,
          x`$6000$ of $12000$ is $\frac12$.`,
        ],
        asked: 0,
        sum: x`\frac{1}{600}+\frac{6}{600}+\frac{45}{600} = \frac{52}{600}`,
        result: x`\frac{1}{600}\div\frac{52}{600} = \frac{1}{52}`,
      }),
      answer: x`$\frac{1}{52}$`,
    }),
    question({
      n: 8,
      ask: x`A factory has two machines $A$ and $B$. Past record shows that machine $A$ produced $60\%$ of the items of output and machine $B$ produced $40\%$ of the items. Further, $2\%$ of the items produced by machine $A$ and $1\%$ produced by machine $B$ were defective. All the items are put into one stockpile and then one item is chosen at random from this and is found to be defective. What is the probability that it was produced by machine $B$?`,
      topic: "Which machine made the bad item?",
      story: tree({
        title: "A defective item",
        branches: [
          {
            name: "machine A",
            icon: { kind: "machine" },
            p: ["0.6", 0.6],
            leaves: two(
              ["defective", "0.02", 0.02, "0.012"],
              ["good", "0.98", 0.98, "0.588"],
            ),
          },
          {
            name: "machine B",
            icon: { kind: "machine" },
            p: ["0.4", 0.4],
            leaves: two(
              ["defective", "0.01", 0.01, "0.004"],
              ["good", "0.99", 0.99, "0.396"],
            ),
          },
        ],
        hit: "defective",
        asked: 1,
        sum: ["0.016", 0.016],
        result: ["1/4", 1 / 4],
        note: "Machine A makes 60 % of all items, machine B 40 %.",
        end: "The bar shows all defective items. One quarter comes from machine B.",
      }),
      ways: bayes({
        event: "the item is defective",
        routes: [
          {
            letter: "E_1",
            meaning: "item from machine A",
            p: "0.6",
            q: "0.02",
            product: "0.012",
          },
          {
            letter: "E_2",
            meaning: "item from machine B",
            p: "0.4",
            q: "0.01",
            product: "0.004",
          },
        ],
        notes: [
          x`$60\%$ of the items, and $2\%$ of them are defective.`,
          x`$40\%$ of the items, and $1\%$ of them are defective.`,
        ],
        asked: 1,
        sum: "0.012+0.004 = 0.016",
        result: x`\frac{0.004}{0.016} = \frac{4}{16} = \frac14`,
      }),
      answer: x`$\frac14$`,
    }),
    question({
      n: 9,
      ask: "Two groups are competing for the position on the Board of directors of a corporation. The probabilities that the first and the second groups will win are $0.6$ and $0.4$ respectively. Further, if the first group wins, the probability of introducing a new product is $0.7$ and the corresponding probability is $0.3$ if the second group wins. Find the probability that the new product introduced was by the second group.",
      topic: "Which group brought the new product?",
      story: tree({
        title: "There is a new product",
        branches: [
          {
            name: "group 1",
            icon: { kind: "kid", i: 3 },
            p: ["0.6", 0.6],
            leaves: two(
              ["new product", "0.7", 0.7, "0.42"],
              ["nothing new", "0.3", 0.3, "0.18"],
            ),
          },
          {
            name: "group 2",
            icon: { kind: "kid", i: 4 },
            p: ["0.4", 0.4],
            leaves: two(
              ["new product", "0.3", 0.3, "0.12"],
              ["nothing new", "0.7", 0.7, "0.28"],
            ),
          },
        ],
        hit: "new product",
        asked: 1,
        sum: ["0.54", 0.54],
        result: ["2/9", 2 / 9],
        note: "The first group wins with 0.6, the second one with 0.4.",
        end: "The bar shows all ways to a new product. The second group has 2/9 of it.",
      }),
      ways: bayes({
        event: "a new product is introduced",
        routes: [
          {
            letter: "E_1",
            meaning: "the first group wins",
            p: "0.6",
            q: "0.7",
            product: "0.42",
          },
          {
            letter: "E_2",
            meaning: "the second group wins",
            p: "0.4",
            q: "0.3",
            product: "0.12",
          },
        ],
        asked: 1,
        sum: "0.42+0.12 = 0.54",
        result: x`\frac{0.12}{0.54} = \frac{12}{54} = \frac29`,
      }),
      answer: x`$\frac29$`,
    }),
    question({
      n: 10,
      ask: "Suppose a girl throws a die. If she gets a $5$ or $6$, she tosses a coin three times and notes the number of heads. If she gets $1, 2, 3$ or $4$, she tosses a coin once and notes whether a head or tail is obtained. If she obtained exactly one head, what is the probability that she threw $1, 2, 3$ or $4$ with the die?",
      topic: "First the die, then the coin",
      story: tree({
        title: "Exactly one head",
        branches: [
          {
            name: "5 or 6",
            icon: { kind: "die", n: 6 },
            p: ["1/3", 1 / 3],
            leaves: two(
              ["1 head in 3 tosses", "3/8", 3 / 8, "1/8"],
              ["other number", "5/8", 5 / 8, "5/24"],
            ),
          },
          {
            name: "1, 2, 3, 4",
            icon: { kind: "die", n: 4 },
            p: ["2/3", 2 / 3],
            leaves: two(
              ["head in 1 toss", "1/2", 1 / 2, "1/3"],
              ["tail", "1/2", 1 / 2, "1/3"],
            ),
          },
        ],
        hit: "exactly one head",
        asked: 1,
        sum: ["11/24", 11 / 24],
        result: ["8/11", 8 / 11],
        note: "5 or 6: three tosses. 1, 2, 3 or 4: only one toss.",
        end: "The bar shows all ways to exactly one head. In 8 of 11 cases she threw 1, 2, 3 or 4.",
      }),
      ways: bayes({
        event: "she gets exactly one head",
        before: [
          [
            "Exactly one head in three tosses",
            x`The results are $HTT$, $THT$ and $TTH$. So $3$ of $8$ results:
$$\frac38$$`,
          ],
        ],
        routes: [
          {
            letter: "E_1",
            meaning: "she throws 5 or 6",
            p: x`\frac13`,
            q: x`\frac38`,
            product: x`\frac18`,
          },
          {
            letter: "E_2",
            meaning: "she throws 1, 2, 3 or 4",
            p: x`\frac23`,
            q: x`\frac12`,
            product: x`\frac13`,
          },
        ],
        notes: [
          x`$2$ of $6$ numbers: $\frac13$. Then three tosses.`,
          x`$4$ of $6$ numbers: $\frac23$. Then one toss.`,
        ],
        asked: 1,
        sum: x`\frac{3}{24}+\frac{8}{24} = \frac{11}{24}`,
        result: x`\frac13\div\frac{11}{24} = \frac{8}{11}`,
      }),
      answer: x`$\frac{8}{11}$`,
    }),
    question({
      n: 11,
      ask: x`A manufacturer has three machine operators $A$, $B$ and $C$. The first operator $A$ produces $1\%$ defective items, where as the other two operators $B$ and $C$ produce $5\%$ and $7\%$ defective items respectively. $A$ is on the job for $50\%$ of the time, $B$ is on the job for $30\%$ of the time and $C$ is on the job for $20\%$ of the time. A defective item is produced, what is the probability that it was produced by $A$?`,
      topic: "Three operators at one machine",
      story: tree({
        title: "A defective item",
        branches: [
          {
            name: "operator A",
            icon: { kind: "kid", i: 0 },
            p: ["0.5", 0.5],
            leaves: two(
              ["defective", "0.01", 0.01, "0.005"],
              ["good", "0.99", 0.99, "0.495"],
            ),
          },
          {
            name: "operator B",
            icon: { kind: "kid", i: 1 },
            p: ["0.3", 0.3],
            leaves: two(
              ["defective", "0.05", 0.05, "0.015"],
              ["good", "0.95", 0.95, "0.285"],
            ),
          },
          {
            name: "operator C",
            icon: { kind: "kid", i: 2 },
            p: ["0.2", 0.2],
            leaves: two(
              ["defective", "0.07", 0.07, "0.014"],
              ["good", "0.93", 0.93, "0.186"],
            ),
          },
        ],
        hit: "defective",
        asked: 0,
        sum: ["0.034", 0.034],
        result: ["5/34", 5 / 34],
        note: "A works half of the time, but makes very few bad items.",
        end: "The bar shows all defective items. Only 5 of 34 come from A.",
      }),
      ways: bayes({
        event: "the item is defective",
        routes: [
          {
            letter: "E_1",
            meaning: "operator A",
            p: "0.5",
            q: "0.01",
            product: "0.005",
          },
          {
            letter: "E_2",
            meaning: "operator B",
            p: "0.3",
            q: "0.05",
            product: "0.015",
          },
          {
            letter: "E_3",
            meaning: "operator C",
            p: "0.2",
            q: "0.07",
            product: "0.014",
          },
        ],
        asked: 0,
        sum: "0.005+0.015+0.014 = 0.034",
        result: x`\frac{0.005}{0.034} = \frac{5}{34}`,
      }),
      answer: x`$\frac{5}{34}$`,
    }),
    question({
      n: 12,
      ask: "A card from a pack of $52$ cards is lost. From the remaining cards of the pack, two cards are drawn and are found to be both diamonds. Find the probability of the lost card being a diamond.",
      topic: "The lost card",
      story: tree({
        title: "Two diamonds from 51 cards",
        branches: [
          {
            name: "lost: diamond",
            icon: { kind: "card", suit: "♦" },
            p: ["1/4", 1 / 4],
            leaves: two(
              ["two diamonds", "132/2550", 132 / 2550, "33/2550"],
              ["other cards", "2418/2550", 2418 / 2550, "604.5/2550"],
            ),
          },
          {
            name: "lost: other",
            icon: { kind: "card", suit: "♠" },
            p: ["3/4", 3 / 4],
            leaves: two(
              ["two diamonds", "156/2550", 156 / 2550, "117/2550"],
              ["other cards", "2394/2550", 2394 / 2550, "1795.5/2550"],
            ),
          },
        ],
        hit: "two diamonds",
        asked: 0,
        sum: ["150/2550", 150 / 2550],
        result: ["11/50", 11 / 50],
        note: "A diamond is lost: only 12 diamonds are left. Another card is lost: 13 diamonds are left.",
        end: "The bar shows all ways to two diamonds. In 11 of 50 cases the lost card is a diamond.",
      }),
      ways: bayes({
        event: "two diamonds are drawn",
        before: [
          [
            "51 cards are left",
            "Two cards are drawn without replacement: first from $51$ cards, then from $50$ cards.",
          ],
        ],
        routes: [
          {
            letter: "E_1",
            meaning: "the lost card is a diamond",
            p: x`\frac14`,
            q: x`\frac{12}{51}\cdot\frac{11}{50}`,
            product: x`\frac{33}{2550}`,
          },
          {
            letter: "E_2",
            meaning: "the lost card is not a diamond",
            p: x`\frac34`,
            q: x`\frac{13}{51}\cdot\frac{12}{50}`,
            product: x`\frac{117}{2550}`,
          },
        ],
        notes: [
          "Then $12$ diamonds are left.",
          "Then all $13$ diamonds are left.",
        ],
        asked: 0,
        sum: x`\frac{33}{2550}+\frac{117}{2550} = \frac{150}{2550}`,
        result: x`\frac{33}{150} = \frac{11}{50}`,
      }),
      answer: x`$\frac{11}{50}$`,
    }),
    question({
      n: 13,
      ask: x`Probability that $A$ speaks truth is $\frac45$. A coin is tossed. $A$ reports that a head appears. The probability that actually there was head is`,
      options: [
        x`(A) $\frac45$`,
        x`(B) $\frac12$`,
        x`(C) $\frac15$`,
        x`(D) $\frac25$`,
      ],
      topic: "Truth or lie?",
      story: tree({
        title: "A says: head",
        branches: [
          {
            name: "head",
            icon: { kind: "coin", side: "H" },
            p: ["1/2", 1 / 2],
            leaves: two(
              ["A says head (truth)", "4/5", 4 / 5, "2/5"],
              ["A says tail (lie)", "1/5", 1 / 5, "1/10"],
            ),
          },
          {
            name: "tail",
            icon: { kind: "coin", side: "T" },
            p: ["1/2", 1 / 2],
            leaves: two(
              ["A says head (lie)", "1/5", 1 / 5, "1/10"],
              ["A says tail (truth)", "4/5", 4 / 5, "2/5"],
            ),
          },
        ],
        hit: "A says head",
        asked: 0,
        sum: ["1/2", 1 / 2],
        result: ["4/5", 4 / 5],
        note: "The coin shows head or tail. Then A speaks the truth with 4/5 or lies with 1/5.",
        end: "The bar shows all cases where A says head. In 4 of 5 cases there really was a head.",
      }),
      ways: bayes({
        event: "A says that there is a head",
        routes: [
          {
            letter: "E_1",
            meaning: "the coin shows head",
            p: x`\frac12`,
            q: x`\frac45`,
            product: x`\frac25`,
          },
          {
            letter: "E_2",
            meaning: "the coin shows tail",
            p: x`\frac12`,
            q: x`\frac15`,
            product: x`\frac{1}{10}`,
          },
        ],
        notes: [
          "A says head: this is the truth.",
          "A says head: this is a lie.",
        ],
        asked: 0,
        sum: x`\frac{4}{10}+\frac{1}{10} = \frac12`,
        result: x`\frac25\div\frac12 = \frac45`,
        after: "Answer **(A)**.",
      }),
      answer: x`(A) $\frac45$`,
    }),
    question({
      n: 14,
      ask: x`If $A$ and $B$ are two events such that $A\subset B$ and $P(B)\ne 0$, then which of the following is correct?`,
      options: [
        x`(A) $P(A\mid B) = \frac{P(B)}{P(A)}$`,
        x`(B) $P(A\mid B)<P(A)$`,
        x`(C) $P(A\mid B)\ge P(A)$`,
        "(D) None of these",
      ],
      topic: "Every red shirt has a balloon",
      story: crowd({
        title: "A lies inside of B",
        a: 3,
        b: 6,
        both: 3,
        total: 12,
        names: ["A", "B"],
        given: "b",
        ask: "a",
        words: ["children with B", "of them with A"],
        result: "3/6",
        cards: [{ name: "P(A): 3 of 12", value: "3/12", color: "#C0222E" }],
        note: "Every child with a red shirt (A) also has a balloon (B). So A lies inside of B.",
        end: "3 of 6 is more than 3 of 12. If we look only at B, the share of A gets larger.",
        tests: [["larger", () => Number(3 / 6 >= 3 / 12), () => 1]],
      }),
      ways: make(
        "The common part is A itself",
        "If A lies inside of B, A and B together is just A.",
        ["given"],
        [
          [
            x`A\subset B`,
            "A lies inside of B: whenever A happens, B happens, too",
          ],
        ],
        [
          [
            "Formula",
            x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)} = \frac{P(A)}{P(B)}$$`,
          ],
          [
            "Compare",
            x`$P(B)\le 1$. So the fraction is at least $P(A)$:
$$P(A\mid B)\ge P(A)$$
Answer **(C)**.`,
          ],
        ],
        [
          [
            "What does A ⊂ B mean?",
            x`Whenever $A$ happens, $B$ happens, too. So $A\cap B = A$.`,
          ],
          [
            "Formula",
            x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)} = \frac{P(A)}{P(B)}$$`,
          ],
          [
            "How large is P(B)?",
            "A probability is never larger than $1$. If we divide by a number up to $1$, the result does not get smaller.",
          ],
          [
            "Compare",
            x`$$\frac{P(A)}{P(B)}\ge P(A)$$
Answer **(C)**.`,
          ],
        ],
      ),
      answer: x`(C) $P(A\mid B)\ge P(A)$`,
    }),
  ],
  { "2": bagsModel, "3": schoolModel },
);
