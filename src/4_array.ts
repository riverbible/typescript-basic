let scores: number[] = [90, 85, 80]

let fruits: Array<string> = ["apple", "banana", "cherry", "blueberry"]

console.log(scores[2])
console.log(fruits.length)

function calculateAvarage(scores: number[]): number {
  let total = scores.reduce((sum, score) => sum + score, 0)
  const result = total / scores.length
  return Number(result.toFixed(2))
}

let mark: number[] = [75, 90, 85]

console.log(`평균: ${calculateAvarage(mark)}`);

const filterFruits = (fruits: string[]): string[] => {
  return fruits.filter(fruit => fruit.startsWith('b'))
}

console.log(`B로 시작하는 과일: ${filterFruits(fruits)}`)

let mixed: any[] = [42, 'hello', true]

const printTypes = (arr: any[]): void => {
  arr.forEach((item, index) => {
    console.log(`index : ${index} :${item}(type : ${typeof item})`)
  })
}

printTypes(mixed)