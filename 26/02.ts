import { robot_path } from "./02_input.js"

function robot_steps(pattern: string[], program: string[]): number {
  let steps = 0
  let patternIndex = 1
  while (program.length > 0) {
    const searchingForTarget = program[0]
    const standingOnColor = pattern[patternIndex]

    const matches = (searchingForTarget === standingOnColor)
    process.stdout.write(matches ? `[${standingOnColor}]` : standingOnColor as string)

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
const steps = robot_steps(pattern, program)
console.log()
console.log({ steps })




