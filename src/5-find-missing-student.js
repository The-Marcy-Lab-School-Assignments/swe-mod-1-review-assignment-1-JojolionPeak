const findMissingStudent = (yesterday, today) => {
  for (let i = 0; i < yesterday.length; i ++){
    if (today.includes(yesterday[i])){
      continue;
    } else {
      return `${yesterday[i]}`
    }
  }
  for (let i = 0; i < today.length; i ++){
    if (yesterday.includes(today[i])){
      continue;
    } else {
      return `${today[i]}`
    }
  }
  return ''
}

console.log(findMissingStudent(
  ["Maya", "Reuben", "Sarah", "James"],
  ["Maya", "Sarah", "James"]
));
// "Reuben"

console.log(findMissingStudent(
  ["Alex", "Jordan"],
  ["Jordan", "Alex"]
));
// "" (no one missing)
