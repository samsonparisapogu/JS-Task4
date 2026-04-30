// LEVEL 2 (Intermediate)
// Task 4: Filter Salaries

let emp = [
  {name:"A", salary:10000},
  {name:"B", salary:50000},
  {name:"C", salary:30000}
];

let result = emp.filter(e => e.salary > 20000);

console.log(result);

// Output :
// {name: 'B', salary: 50000}
// {name: 'C', salary: 30000}