const person = { name: "Ada", age: 25, country: "Nigeria" };
const { name, age } = person;

const colors = ["red", "green", "blue"];
const [first, second] = colors;

console.log(name, age);     // Ada 25
console.log(first, second); // red green
