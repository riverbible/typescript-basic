// interface Animal {
//   name: string
// }

// interface Dog extends Animal {
//   breed: string
// }

type Animal = { name: string }
type Dog = Animal & { breed: string }

const dog: Dog = {
  name: 'bibi',
  breed: '진돗개'
}

interface User { name: string }
interface User { age: number }

const user1: User = {
  name: 'Alice',
  age: 25
}

// type User={name:string}
// type User={age:number}

type ID = string | number
type Point = [number,number]
type Name = string
