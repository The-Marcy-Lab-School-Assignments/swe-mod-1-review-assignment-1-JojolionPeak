const createGreeting = (name) => {
  return `Hello, ${name}`
}

const addExcitement = (message) => {
  return `${message}!!`
}

const greetWithExcitement = (name) => {
  let msg = createGreeting(name);
  let msg2 = addExcitement(msg);
  return msg2;
}

console.log(createGreeting("Alex")); // Should print: "Hello, Alex"
console.log(addExcitement("Alex")); // Should print: "Alex!!"
console.log(greetWithExcitement("Alex")); // Should print: "Hello, Alex!!"
