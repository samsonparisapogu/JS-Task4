// BONUS (Interview Level 🔥)
// Task 13: Find Second Largest

{
let arr = [10, 50, 20, 40];

let result = [...new Set(arr)].sort((a, b) => b - a)[1];

console.log(result);
}

// Output :
// 40