type Person = { name: string }
type Employee = { employeeId: number }

type Staff = Person & Employee

const worker: Staff = {
  name: 'Alice',
  employeeId: 1
}

interface Car {
  brand: string
}

interface Electric {
  battery: number
}

type ElectricCar = Car & Electric

const myCar:ElectricCar={
  brand:"Hyundai",
  battery:20
}

type Logger={
  log:()=>void
}

type TimeStamp={
  time:Date
}

const printLog=(item:Logger & TimeStamp)=>{
  item.log()
  console.log(item.time.toLocaleDateString())
}

printLog({
  log:()=>console.log('Logging...'),
  time:new Date()
})