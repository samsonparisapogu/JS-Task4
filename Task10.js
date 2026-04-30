// LEVEL 4 (Advanced Thinking)
// Task 10: Group by Salary

{
let emp = [
  {name:"A", salary:10000},
  {name:"B", salary:50000},
  {name:"C", salary:10000}
];

let result = emp.reduce((acc, e) => {
  if (!acc[e.salary]) {
    acc[e.salary] = [];
  }
  acc[e.salary].push(e.name);
  return acc;
}, {});

console.log(result);
}

// Output :
// { 
//   10000: ['A', 'C'],
//   50000: ['B']
//  }