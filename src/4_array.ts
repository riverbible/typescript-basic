let scores: number[] = [90, 85, 80]

let fruits: Array<string> = ["apple", "banana", "cherry"]

console.log(scores[2])
console.log(fruits.length)

function calculateAvarage(scores: number[]): number {
  let total = scores.reduce((sum, score) => sum + score, 0)
  const result = total/scores.length
  return Number(result.toFixed(2))
}

let mark: number[] = [75, 90, 85]

console.log(`평균: ${calculateAvarage(mark)}`);
