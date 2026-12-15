function logMessage(message: string): void {
  console.log(message); // 단순히 출력만 함
}

function greetUser(user: string): void {
  console.log(`Hello, ${user}!`)
}

greetUser('Alice')

const printFruits = (fruits: string[]): void => {
  fruits.forEach((f) => {
    console.log(`과일 ${f}`)
  })
}

printFruits(["사과", "바나나", "오렌지"])