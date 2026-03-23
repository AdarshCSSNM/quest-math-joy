// Arithmetic problem generation
export interface MathProblem {
  question: string;
  answer: number;
  choices?: number[];
}

type Difficulty = "easy" | "medium" | "hard";

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const roundTo = (n: number, d: number) => Math.round(n * 10 ** d) / 10 ** d;
const shuffle = <T>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

const ranges: Record<Difficulty, [number, number]> = {
  easy: [2, 20],
  medium: [10, 100],
  hard: [50, 500],
};

export function generateArithmeticProblem(difficulty: Difficulty): MathProblem {
  const [min, max] = ranges[difficulty];
  const ops = ["+", "-", "×", "÷"] as const;
  const op = ops[rand(0, 3)];

  let a: number, b: number, answer: number, question: string;

  switch (op) {
    case "+":
      a = rand(min, max); b = rand(min, max);
      answer = a + b;
      question = `${a} + ${b}`;
      break;
    case "-":
      a = rand(min, max); b = rand(min, Math.min(a, max));
      answer = a - b;
      question = `${a} − ${b}`;
      break;
    case "×":
      a = rand(min, Math.min(max, difficulty === "hard" ? 30 : max));
      b = rand(2, difficulty === "hard" ? 20 : 12);
      answer = a * b;
      question = `${a} × ${b}`;
      break;
    case "÷":
      b = rand(2, difficulty === "hard" ? 20 : 12);
      answer = rand(min, Math.min(max, 50));
      a = answer * b;
      question = `${a} ÷ ${b}`;
      break;
  }

  return { question: question!, answer: answer! };
}

// Advanced math problem generation
function factorial(n: number): number {
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function C(n: number, r: number): number {
  return factorial(n) / (factorial(r) * factorial(n - r));
}

function P(n: number, r: number): number {
  return factorial(n) / factorial(n - r);
}

type AdvancedTopic = "matrix" | "probability" | "statistics" | "combinatorics";

function generateMatrixProblem(difficulty: Difficulty): MathProblem {
  const [min, max] = difficulty === "easy" ? [1, 5] : difficulty === "medium" ? [1, 10] : [1, 20];

  // 2x2 matrix determinant
  const a = rand(min, max), b = rand(min, max), c = rand(min, max), d = rand(min, max);
  const answer = a * d - b * c;
  const question = `det |${a}  ${b}|\n    |${c}  ${d}|`;
  const choices = shuffle([answer, answer + rand(1, 5), answer - rand(1, 5), answer + rand(6, 12)]);

  return { question: `Find the determinant:\n| ${a}  ${b} |\n| ${c}  ${d} |`, answer, choices };
}

function generateProbabilityProblem(difficulty: Difficulty): MathProblem {
  if (difficulty === "easy") {
    const total = rand(6, 20);
    const favorable = rand(1, total - 1);
    const answer = roundTo(favorable / total, 3);
    return {
      question: `A bag has ${total} balls, ${favorable} are red. P(red) = ?`,
      answer,
      choices: shuffle([answer, roundTo(answer + 0.1, 3), roundTo(Math.max(0, answer - 0.1), 3), roundTo(1 - answer, 3)]),
    };
  }
  // Dice probability
  const dice = difficulty === "medium" ? 2 : 3;
  const targetSum = rand(dice + 1, dice * 5);
  // Count combos
  let count = 0;
  if (dice === 2) {
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === targetSum) count++;
    const answer = roundTo(count / 36, 3);
    return {
      question: `Rolling 2 dice, P(sum = ${targetSum}) = ?`,
      answer,
      choices: shuffle([answer, roundTo(answer + 0.05, 3), roundTo(Math.max(0, answer - 0.03), 3), roundTo(answer * 2, 3)]),
    };
  }
  for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) for (let k = 1; k <= 6; k++) if (i + j + k === targetSum) count++;
  const answer = roundTo(count / 216, 3);
  return {
    question: `Rolling 3 dice, P(sum = ${targetSum}) = ?`,
    answer,
    choices: shuffle([answer, roundTo(answer + 0.02, 3), roundTo(Math.max(0.001, answer - 0.01), 3), roundTo(answer * 1.5, 3)]),
  };
}

function generateStatisticsProblem(difficulty: Difficulty): MathProblem {
  const len = difficulty === "easy" ? 5 : difficulty === "medium" ? 7 : 9;
  const nums = Array.from({ length: len }, () => rand(1, 30)).sort((a, b) => a - b);
  const type = rand(0, 1);

  if (type === 0) {
    // Mean
    const sum = nums.reduce((a, b) => a + b, 0);
    const answer = roundTo(sum / len, 2);
    return {
      question: `Find the mean of: ${nums.join(", ")}`,
      answer,
      choices: shuffle([answer, roundTo(answer + 1.5, 2), roundTo(answer - 2, 2), nums[Math.floor(len / 2)]]),
    };
  }
  // Median
  const answer = len % 2 === 1 ? nums[Math.floor(len / 2)] : roundTo((nums[len / 2 - 1] + nums[len / 2]) / 2, 2);
  return {
    question: `Find the median of: ${nums.join(", ")}`,
    answer,
    choices: shuffle([answer, answer + 1, answer - 1, nums[0]]),
  };
}

function generateCombinatoricsProblem(difficulty: Difficulty): MathProblem {
  const type = rand(0, 1);
  if (type === 0) {
    const n = difficulty === "easy" ? rand(4, 7) : difficulty === "medium" ? rand(6, 10) : rand(8, 14);
    const r = rand(2, Math.min(n - 1, 5));
    const answer = C(n, r);
    return {
      question: `C(${n}, ${r}) = ?`,
      answer,
      choices: shuffle([answer, P(n, r), C(n, r - 1), answer + rand(1, 20)]),
    };
  }
  const n = difficulty === "easy" ? rand(3, 5) : difficulty === "medium" ? rand(4, 7) : rand(5, 8);
  const r = rand(2, Math.min(n, 4));
  const answer = P(n, r);
  return {
    question: `P(${n}, ${r}) = ?`,
    answer,
    choices: shuffle([answer, C(n, r), answer + rand(1, 30), answer * 2]),
  };
}

const topicGenerators: Record<AdvancedTopic, (d: Difficulty) => MathProblem> = {
  matrix: generateMatrixProblem,
  probability: generateProbabilityProblem,
  statistics: generateStatisticsProblem,
  combinatorics: generateCombinatoricsProblem,
};

const topics: AdvancedTopic[] = ["matrix", "probability", "statistics", "combinatorics"];

export function generateAdvancedProblem(difficulty: Difficulty): MathProblem & { topic: AdvancedTopic } {
  const topic = topics[rand(0, topics.length - 1)];
  return { ...topicGenerators[topic](difficulty), topic };
}

export type { Difficulty, AdvancedTopic };
