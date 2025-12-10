/*
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

<Your explanation goes here>
// When the index variable is being initialized, it's being set to the index of a target string in an array
// However, if the string is not included in the array, the index will be set to 0
// When we use Array.splice(), if our starting index, is negative, we start from the back of the array
// We end up deleting the last value on accident when we use findAndRemove with a target value that is not present in the inputted array.
*/
const findAndRemove = (arr, target) => {
  if (arr.includes(target)){
    const index = arr.indexOf(target);
    arr.splice(index, 1);
    return arr;
  };
  return arr;
}

const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]
