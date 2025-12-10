const uniqueNames = (names) => {
// Keeps first occurrence with original caps
// Removes all duplicates regardless of casing
// Maintains the original order
// Returns a new array (check)
  const output = [];
  const outputCopy = [];
  for(let i = 0; i < names.length; i++) {
    outputCopy.push(names[i].toLowerCase());
  };
  for (let i = 0; i < outputCopy.length; i++){
    if(output[i].toLowerCase() === outputCopy[i] && outputCopy.includes(names[i].toLowerCase()) === false){
      output.push(names[i]);
    } else if (output[i]){
      output.push(names[i]);
    }
  }
  return output;
}

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]

console.log(uniqueNames(["ALEX", "Alex", "alex", "AlEx"]));
// ["ALEX"]
