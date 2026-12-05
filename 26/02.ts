import { robot_path } from "./02_input.js"

function countColors(program: string[]): Map<string, number> {
  const colorCounts = new Map()
  program.forEach(color => {
    let existingColor = colorCounts.get(color)
    if (existingColor) {
      colorCounts.set(color, existingColor += 1)
    } else {
      colorCounts.set(color, 1)
    }
  })
  return colorCounts
}

function rearrangeProgramToFurthestRange(pattern: string[], program: string[]): string[] {
  const programColorsMap = countColors(program)
  const longestPossibleProgram = pattern.flatMap((color) => {
    const currentColorAmount = programColorsMap.get(color)
    return color.repeat(currentColorAmount).split("")
  }).filter(item => item !== undefined)
  // 

  return longestPossibleProgram
}

function robot_steps(pattern: string[], program: string[]): number {
  let steps = 0
  let patternIndex = 1
  while (program.length > 0) {
    const searchingForTarget = program[0]
    const standingOnColor = pattern[patternIndex]

    const matches = (searchingForTarget === standingOnColor)

    if (matches) {
      program.splice(0, 1);
    }
    patternIndex += 1;
    const isOnViolet = (patternIndex === 6)
    if (isOnViolet) {
      patternIndex = 0;
    }
    steps += 1;
  }
  return steps
}

const pattern = "roygbv".split("")
const program = robot_path.split("")

const arrangementForFurthestTravel = "rvgyo".split("")
const furthestProgram = rearrangeProgramToFurthestRange(arrangementForFurthestTravel, program)

const furthestSteps = robot_steps(pattern, furthestProgram)
console.log({ furthestSteps })



