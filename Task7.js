// LEVEL 3 (Logic Building)
// Task 7: Remove Duplicates

{
let arr = [1,2,2,3,4,4,5];

let result = [...new Set(arr)];

console.log(result);
}

// Output :
// [1, 2, 3, 4, 5]