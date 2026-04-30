// Task 11: Flatten Array (without flat)

{
let arr = [1,[2,[3,[4]]]];

function flatten(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      result = result.concat(flatten(arr[i]));
    } else {
      result.push(arr[i]);
    }
  }

  return result;
}

let output = flatten(arr);

console.log(output);
}

// Output :
// [1, 2, 3, 4]