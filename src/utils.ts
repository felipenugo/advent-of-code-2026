// returns the input from the file in the @filePath
export const readInput = async (filePath : string) : Promise<string> =>
      await Bun.file(filePath).text()

// prints the solution
export const printSolution = (solution: number): void => {
    const solutionLabel = "SOLUTION: "
    const numberOfStars = solutionLabel.length + solution.toString().length
    const solutionDecoration = '*'.repeat(numberOfStars)

    console.log(solutionDecoration)
    console.log(solutionLabel + solution)
    console.log(solutionDecoration)
}


