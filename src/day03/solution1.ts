import { readInput } from "../utils";


// raw input
const FILE_PATH: string = "input.txt";
const rawInput: string = await readInput(FILE_PATH);


// processed input
const COLS = Array.from(rawInput).findIndex((char) => char === '\n');
const ROWS = rawInput.trim().split('\n').length
const CORNER = '#'

const matrixInput: string[] = rawInput.trim().split('\n')
const numberOfRows: number = matrixInput.length;
const numberOfCols: number = matrixInput.at(0)?.length ?? 0;
const matrix: string[][] = rawInput.trim().split('\n').map((item) => item.trim().split(''))




// code
let numberOfSquares = 0
for (let i = 0; i < ROWS; i++) {
    for (let j = 0; j < COLS; j++) {
        for (let k = j + 1; k < COLS; k++) {
            if (matrix[i]?.at(j) === CORNER && matrix[i]?.at(k) === CORNER) {
                const delta: number = k - j;
                const edge1 = matrix[i + delta]?.at(j);
                const edge2 = matrix[i + delta]?.at(k);
                if (k < COLS && i + delta < ROWS) {
                    if (edge1 === CORNER && edge2 === CORNER){
                        console.log("delta: ", delta, ", i: ", i,  ", j: ", j, " , k: ", k, " ,edge1: ", edge1, ", edge2: ", edge2)
                        //console.log("i: ", i, ", j: ", j, ", k: ", k)
                        numberOfSquares++;
                    }
                }
            }
        }
    }
}


console.log("rows: ", ROWS, "cols: ", COLS)
//console.log("matrix: ", matrix)
await Bun.write("output.txt", matrix.toString());


console.log("number of squares: ", numberOfSquares)

