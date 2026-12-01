export const readInput = async (filePath : string) : Promise<string> =>
      await Bun.file(filePath).text()