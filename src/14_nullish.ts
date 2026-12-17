type User = {
  name: string,
  email?: string,
  address?: {
    city: string
  }
}

const luna: User = {
  name: "루나"
}

const kai: User = {
  name: "카이",
  email: "test@test.com",
  address: {
    city: "부산"
  }
}

console.log(luna.name)
console.log(luna.address?.city)

console.log(kai.name)
console.log(kai.address?.city)

console.log(luna.email ?? "없음")

const count = 0 //false

console.log(count || 10, count ?? 10)

let selected: string | null = null
selected = "김밥"

function getLength(text: string | null): number {
  if (text == null) return 0
  return text.length
}

console.log(getLength(selected))

const menus = ['김밥', '라면']

const found = menus.find((m) => m == "떡볶이")

console.log(found?.length ?? 0)
