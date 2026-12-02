import { printSolution, readInput } from "../utils";
import { waypoints } from "./consts";

// raw data
const FILE_PATH = "input.txt";
const rawData: string = await readInput(FILE_PATH);


// processed data
const data: string = rawData.trim()


// code
export function resolveCode(data: string, waypoints: string[]): number {
    const numberOfWaypoints: number = waypoints.length

    let steps: number = 1;
    for (const currentWaypoint of data) {
        let found: boolean = false;
        while (!found) {
            const currentWaypointIndex: number = steps % numberOfWaypoints;
            if (currentWaypoint === waypoints[currentWaypointIndex])
                found = true;
            steps++;
        }
    }
    const solution: number = steps - 1;
    return solution
}

// solution
const solution = resolveCode(data, waypoints)
printSolution(solution)
