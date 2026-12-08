import { readInput } from "../utils";
import { Point } from "./point";


// raw input
const FILE_PATH: string = "input.txt";
const rawInput: string = await readInput(FILE_PATH);


// processed input
const COLS = Array.from(rawInput).findIndex((char) => char === '\n');
const ROWS = rawInput.trim().split('\n').length
const CORNER = '#'

const matrixInput: string[] = rawInput.trim().split('\n')
const matrix: string[][] = rawInput.trim().split('\n').map((item) => item.trim().split(''))

const inMatrixRange = (p: Point): boolean =>
    p.getX() >= 0 && p.getY() >= 0 && p.getX() < ROWS && p.getY() < COLS

const getMatrixElement = (p: Point) =>
    matrix.at(p.getX())?.at(p.getY())


export const getSquares = (rowIndex: number, colIndex: number) => {
    const leftUpPoint: Point = new Point(rowIndex, colIndex);

    let numberOfSquares = 0;
    for (let i = rowIndex; i < ROWS; i++) {
        for (let j = colIndex + 1; j < COLS; j++) {
            const rightUpPoint: Point = new Point(i, j);
            const element = getMatrixElement(rightUpPoint)
            if (element === CORNER) {
                const perpDirection = leftUpPoint.perpDir(rightUpPoint)

                const leftBottomPoint: Point = leftUpPoint.sum(perpDirection);
                const rightBottomPoint: Point = rightUpPoint.sum(perpDirection);

                if (rowIndex === 0 && colIndex === 0 && i === 0) {

                    console.log("perpdirection: ");
                    perpDirection.print();
                    console.log("left down: ")
                    leftBottomPoint.print();
                    console.log("right down: ");
                    rightBottomPoint.print();
                }

                if (inMatrixRange(leftBottomPoint) && inMatrixRange(rightBottomPoint) && getMatrixElement(leftBottomPoint) === CORNER && getMatrixElement(rightBottomPoint) === CORNER) {
                    numberOfSquares++;
                    if (rowIndex === 0 && colIndex === 0) {
                        console.log("ITEM")
                        leftUpPoint.print()
                        rightUpPoint.print()
                        leftBottomPoint.print();
                        console.log(getMatrixElement(new Point(1, -1)))
                        rightBottomPoint.print()
                    }
                }
            }
        }
    }
    return numberOfSquares;
}

// code
let numberOfSquares = 0
for (let i = 0; i < ROWS - 1; i++) {
    for (let j = 0; j < COLS - 1; j++) {
        if (matrix.at(i)?.at(j) === CORNER) {

            numberOfSquares += getSquares(i, j);
            console.log("SQUARES: ", getSquares(i, j));
            new Point(i, j).print()
        }
    }
}


console.log("number of squares: ", numberOfSquares)

