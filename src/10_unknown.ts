const processInput = (value: unknown): void => {
  if (typeof value === "string") {
    console.log(`String : ${value.toUpperCase()}`)
  } else if (typeof value === "number") {
    console.log(`Number : ${value.toFixed()}`)
  } else {
    console.log('Unknown Type')
  }
}

processInput("Hello")
processInput(123)
processInput(true)

const handle = (value: unknown): void => {
  if (Array.isArray(value)) {
    console.log(`배열의 길이 : ${value.length}`)
  } else {
    console.log('배열이 아닙니다.')
  }
}

handle([1, 2, 3])
handle("hello")

let value:unknown="Typescript"
// value=20

console.log((value as string).toUpperCase());
