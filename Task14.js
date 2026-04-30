// Task 14: Count Characters

{
let str = "aabbccdde";

let result = str.split("").reduce((acc, ch) => {
  acc[ch] = (acc[ch] || 0) + 1;
  return acc;
}, {});

console.log(result);
}

// Output :
// {a: 2, b: 2, c:2, d: 2, e: 1}