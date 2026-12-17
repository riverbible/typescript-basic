const logItems = (items: string[] | string): void => {
  if (Array.isArray(items)) {
    items.forEach((item) => {
      console.log(item)
    })
  } else {
    console.log(items)
  }
}

logItems(['Hello', 'world']);
logItems('Hello');

const formatInput = (input: string | number): string => {
  if (typeof input == "number") {
    return input.toFixed(3)
  } else if (typeof input == "string") {
    return input.toLowerCase()
  } else {
    return "숫자나 문자를 입력해 주세요."
  }
}

console.log(formatInput("HIGH_GROUND"));
console.log(formatInput(123456));
//console.log(formatInput(true));
