import { getUserInput } from "../utils/input.js";

const defaultInput = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;

async function main() {
  const input = await getUserInput("Enter report data:", defaultInput, true);

  const result = countSafeReports(input);
  console.log(`Safe reports: ${result}`);
}

function isSafeReport(levels) {
  const diffs = [];
  for (let i = 1; i < levels.length; i++) {
    diffs.push(levels[i] - levels[i - 1]);
  }

  const allIncreasing = diffs.every((d) => d > 0);
  const allDecreasing = diffs.every((d) => d < 0);
  const validDiffs = diffs.every((d) => Math.abs(d) >= 1 && Math.abs(d) <= 3);

  return (allIncreasing || allDecreasing) && validDiffs;
}

function countSafeReports(input) {
  return input
    .trim()
    .split("\n")
    .filter((line) => isSafeReport(line.trim().split(" ").map(Number))).length;
}

export default main;
