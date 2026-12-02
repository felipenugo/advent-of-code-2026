import { printSolution, readInput } from "../utils";
import { resolveCode } from "./solution1";
import { RANKING_ORDER, waypoints } from "./consts";

// raw data
const FILE_PATH = "input.txt";
const rawData: string = await readInput(FILE_PATH);


// processed data
const data: string = rawData.trim()


//code
const compare = (a: string, b: string): number => {
    const firstItem = RANKING_ORDER[a]??0;
    const secondItem = RANKING_ORDER[b]??0;
    return firstItem - secondItem;
}
const sortedData = Array.from(data).sort((a, b) => compare(a, b)).toString().replaceAll(',','')


// solution
const solution = resolveCode(sortedData, waypoints);
printSolution(solution)
