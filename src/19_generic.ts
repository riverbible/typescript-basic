const isEqual = <T>(a: T, b: T): boolean => {
  return a === b
}

console.log(isEqual(3, 3))
console.log(isEqual('a', 'a'))
console.log(isEqual('a', '5'))

const getFiresElement = <T>(arr: T[]): T => {
  return arr[0]
}

const firstNum = getFiresElement([10, 20, 30])
const firstStr = getFiresElement(["Hello", "world", "type"])

console.log(firstNum);
console.log(firstStr);


const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key]
}

const user = {
  name: 'Alice',
  age: 30
}

const name = getProperty(user,"name")
console.log(name);
