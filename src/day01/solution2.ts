import { readInput } from "../utils";

const PATH_FILE: string = "input.txt";


// raw data
const rawData: string = await readInput(PATH_FILE);


// processed data
const data: string[] = rawData.trim().split('\n');


// code
const repetitionsById = new Map<string, number>();

for (const currentId of data) {
    const currentIdCounter: number = repetitionsById.get(currentId) ?? 0;
    repetitionsById.set(currentId, currentIdCounter + 1);
}

const sortedByRepetitions = Array.from(repetitionsById).sort(([, value1], [, value2]) => value1 - value2)
const [[first,], [second,], [third,]] = [...sortedByRepetitions]
const solution : number = Number.parseInt(first) * Number.parseInt(second) * Number.parseInt(third)


// solution
const solutionLabel = "SOLUTION: "
const numberOfStars = solutionLabel.length + solution.toString().length
const solutionDecoration = '*'.repeat(numberOfStars)

console.log(solutionDecoration)
console.log(solutionLabel + solution)
console.log(solutionDecoration)
