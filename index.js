// Return a new array where every number is multiplied by 5.
// const numbers = [10, 20, 30, 40, 50];

// const modiFicationArray = numbers.map(number => number*5)
// console.log(modiFicationArray);

// const names = ["john", "sara", "david"];
// const upperCase = names.map(name => name.toUpperCase())
// console.log(upperCase);
// const employees = [
//   { name: "John", salary: 30000 },
//   { name: "Sara", salary: 50000 },
//   { name: "David", salary: 70000 }
// ];
// const newArray = employees.map(employee => ({
//     name : employee.name,
//     newSalary : employee.salary * 1.20,
// }))


// console.log(newArray);


const users = [
  { firstName: "John", lastName: "Doe" },
  { firstName: "Sara", lastName: "Smith" }
];

// users.push({firstName: "Imran", lastName: "M"});

// const addNewUser = [
//     ...users,
//     {
//         firstName:"yasmin",
//         lastName:"parveen",

//     }
// ]


// console.log(addNewUser);

// const numbers = [2,4,5,8,9,12,15];
const Name = ["john","sara","david"]

// const oddNumber = numbers.filter(odd => odd % 2 !== 0);
// console.log(oddNumber);
// const evenNumber = numbers.filter(even => even % 2 == 0);
// console.log(evenNumber);
// const greaterThantwenty = numbers.filter(num => num  > 9);
// console.log(greaterThantwenty);
// const doubleNumbers = numbers.map(num => num*2);
// console.log(doubleNumbers);
// const squereNumber = numbers.map(num => num**2);
// console.log(squereNumber);
// const upperCaseName = Name.map(name => name.toUpperCase());
// console.log(upperCaseName);
// const stringLength = Name.map(name => name.length);
// console.log(stringLength);
// const indexFind = Name.map(name => name.indexFind);
// console.log(addMr);
// get event number
const numbers = [10, 15, 20, 25, 30];
const getEventNumber = numbers.filter(num =>{
  if(num % 2 == 0){
    console.log('even number is:', num);
    return true;
  }
  return false;
})
console.log(getEventNumber);

const employees = [
  { id: 1, name: "John" },
  { id: 2, name: "Sara" },
  { id: 3, name: "David" }
];
const employeesName = employees.map(employee => employee.name);
console.log(employeesName);
const employeeId = employees.map(employee => employee.id);
console.log(employeeId);
const users1 = [
  {name:"John",age:20},
  {name:"Sara",age:25},
  {name:"David",age:19}
];
const aboveEighteenUser = users1.every(user => {
  if(user.age >= 18){
    console.log(user.age);
    return true;
  }
  return false;
})
console.log(aboveEighteenUser);
const products = [
  {name:"Laptop",price:80000},
  {name:"Mouse",price:700},
  {name:"Keyboard",price:1500},
  {name:"Phone",price:45000}
];
const aboveFiveThousend = products.filter(product => {
  if(product.price >= 5000){
    console.log(product.price);
    return true
  }
  return false;
})
console.log(aboveFiveThousend);

const gstProduct = aboveFiveThousend.map(product => ({
...product,
gstPrice : product.price + (product.price* 18/100)
}));
console.log(gstProduct);

const Arrayusers = [
 {name:"John",active:true},
 {name:"Sara",active:false},
 {name:"David",active:true}
];
const activeUser = Arrayusers.filter(user => {
  if(user.active === true){
    console.log(user.active);
    return true;
  }
  return false;
})
console.log(activeUser);
 

  

