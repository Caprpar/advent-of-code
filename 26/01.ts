import { container_ids } from "./01_input.js"

function populateMap(number: number, inputMap: Map<number, number>) {
  let currentCount = inputMap.get(number)
  if (currentCount) {
    currentCount += 1
    inputMap.set(number, currentCount)
  } else {
    inputMap.set(number, 1)
  }
}

function multiplyArray(array: number[]) {
  return array.reduce((prev, curr) => {
    return prev * curr
  }, 1)
}

function sortAscOrDesc(choice: "desc" | "asc", a: number[], b: number[]) {
  if (!a[1] || !b[1]) throw new Error("")
  const pick = {
    "desc": a[1] - b[1],
    "asc": b[1] - a[1]
  }
  return pick[choice]
}

function pickLeastOrTopMostCommon(commonRange: number, input: number[], pickLeast = false, withCount = false): number | number[] {
  const containerIds = new Map()
  input.forEach((number) => populateMap(number, containerIds))

  const idWithCountArray: number[][] = [...containerIds.entries()]
  const sortedIdWithCountArray: number[][] = idWithCountArray.toSorted((a: number[], b: number[]) => sortAscOrDesc(pickLeast ? "desc" : "asc", a, b))
  const leastOrTopIds: number[][] = sortedIdWithCountArray.splice(0, commonRange)
  const extractIds = leastOrTopIds.map(idWithCount => withCount ? idWithCount : idWithCount[0])

  return extractIds as number[] | number
}

const TOP_AMOUNT = 3
const mostCommon = pickLeastOrTopMostCommon(TOP_AMOUNT, container_ids)
const mostLeast = pickLeastOrTopMostCommon(TOP_AMOUNT, container_ids, true) as number[]

console.log({ mostLeast, mostCommonMutliplied: multiplyArray(mostLeast) })


