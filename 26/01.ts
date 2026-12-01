// get most common by number

import { input_01 } from "./input_01.js"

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

function topMostCommon(topAmount: number, input: number[], withCount = false) {
  const containerIds = new Map()
  input.forEach((number) => populateMap(number, containerIds))
  const idWithCountArray: number[][] = [...containerIds.entries()]
  const sortedIdWithCountArray: number[][] = idWithCountArray.toSorted((a: number[], b: number[]) => b[1] - a[1])
  const topMostCommonIds: number[] = sortedIdWithCountArray.splice(0, topAmount).map(idWithCount => withCount ? idWithCount : idWithCount[0])
  return topMostCommonIds
}

const TOP_AMOUNT = 3
const mostCommon = topMostCommon(TOP_AMOUNT, input_01)
console.log({ mostCommon })
console.log({ mostCommonMutliplied: multiplyArray(mostCommon) })


