import { readInput } from "../utils";

// raw data
const FILE_PATH = "input.txt";
const rawData: string = await readInput(FILE_PATH);


// processed data
const data: string = rawData.trim()


// waypoints
const RED = 'r';
const ORANGE = 'o';
const YELLOW = 'y';
const GREEN = 'g';
const BLUE = 'b';
const VIOLET = 'v';

const waypoints: string[] = [RED, ORANGE, YELLOW, GREEN, BLUE, VIOLET];
const numberOfWaypoints: number = waypoints.length


// code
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


// solution
const solutionLabel = "SOLUTION: "
const numberOfStars = solutionLabel.length + solution.toString().length
const solutionDecoration = '*'.repeat(numberOfStars)

console.log(solutionDecoration)
console.log(solutionLabel + solution)
console.log(solutionDecoration)
