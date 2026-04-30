// Task 6: Reduce Sum

{
let emp = [
  {name:"A", salary:10000},
  {name:"B", salary:50000},
  {name:"C", salary:30000}
];

let result = emp.reduce((sum, e) => sum + e.salary, 0);

console.log(result);
}

// Output :
// 90000