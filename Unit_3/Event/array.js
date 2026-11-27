// let student1 = "Sonar";
// let student2 = "Rupam";
// let student3 = "David";
// console.log(student1);
// console.log(student2);
// console.log(student3);
// 
// 
// //instead of creating multiple variables for each student, 
// // we can use an array to store all the students in a single variable. 
// // This makes it easier to manage and access the data.
// //  let students = ["Sonar", "Rupam", "David"];
// // console.log(students[0]);
// // console.log(students[1]);
// // console.log(students[2]);
// 
// //IntelliSense → Code suggestions/autocomplete in VS Code
// //Changing an Array Value
let students1 = ["Sonar", "Rupam", "David"];
students1[0] = "Ankita";
console.log(students1[0]); 
// 
//Finding the Length of an Array
let students2 = ["Sonar", "Rupam", "David"];
console.log(students2.length);
// 
//push() – Add an item at the end
let students3 = ["Sonar", "Rupam", "David"];
students3.push("Ankita");
console.log(students3);
// 
//pop() – Remove an item from the end
let students4 = ["Sonar", "Rupam", "David"];
students4.pop();
console.log(students4);
// 
//unshift() – Add an item at the beginning
let students5 = ["Sonar", "Rupam", "David"];
students5.unshift("Ankita");
console.log(students5);
// 
//shift() – Remove an item from the beginning
let students6 = ["Sonar", "Rupam", "David"];
students6.shift();
console.log(students6);
// 
//splice() – Add or remove items from a specific index 
//array.splice(start, deleteCount, itemToAdd)->syntax
//In the above example, we are adding "Ankita" at index 1 
// and not removing any items (deleteCount is 0).
let students7 = ["Sonar", "Rupam", "David"];
students7.splice(1, 0, "Ankita");
console.log(students7);
// 
//includes() – Check whether a value exists
let students8 = ["Sonar", "Rupam", "David"];
console.log(students8.includes("Rupam"));
// 
//indexOf() – Find the index of a value
let students9 = ["Sonar", "Rupam", "David"];
console.log(students9.indexOf("David"));
// 
//sort() – Sort the array in ascending order
let students10 = ["Sonar", "Rupam", "David"];
students10.sort();
console.log(students10);
// 
//reverse() – Reverse the order of the array
let students11 = ["Sonar", "Rupam", "David"];
students11.reverse();
console.log(students11);
// 
//concat() – Merge two or more arrays
let students12 = ["Sonar", "Rupam", "David"];
let newStudents = ["Ankita", "Nidhi"];
let allStudents = students12.concat(newStudents);
console.log(allStudents);
// 
//slice() – Extract a portion of an array
let students14 = ["Sonar", "Rupam", "David", "Ankita", "Nidhi"];
let slicedStudents = students14.slice(1, 4);
console.log(slicedStudents);
// 
//join() – Join all elements of an array into a string
let students15 = ["Sonar", "Rupam", "David"];
let joinedStudents = students15.join(", ");
console.log(joinedStudents);
// 
//forEach() – Execute a function for each array element
let students16 = ["Sonar", "Rupam", "David"];
students16.forEach(function(student) { // The function takes each student as an argument
  console.log(student);
});
// 
//map() – Create a new array by applying a function to each element
//Go through every item in an array, 
// do something with each item, and create a new array.
let students17 = ["sonar", "rupam", "David"];
let upperCaseStudents = students17.map(function(student) {
  return student.toUpperCase();
});
console.log(upperCaseStudents);
// 
//filter() – Create a new array with elements that pass a test
let students18 = ["Sonar", "Rupam", "David", "Ankita", "Nidhi"];
let filteredStudents = students18.filter(function(student) {
  return student.length > 5; // Filter students with names longer than 5 characters
});
console.log(filteredStudents);
// 
//reduce() – Reduce the array to a single value
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce(function(total, number) {
  return total + number; // Add each number to the total
}, 0); // Start with an initial total of 0
console.log(sum);
// 
//or
let number = [1, 2, 3, 4, 5,7];
let sums = number.reduce((total, number) => total + number, 0);
console.log(sums);
// 
//find() – Find the first element that passes a test
let students19 = ["Sonar", "Rupam", "David", "Ankita", "Nidhi"];
let foundStudent = students19.find(function(student) {
  return student.startsWith("A"); // Find the first student whose name starts with "A"
});
console.log(foundStudent);
//or
let students20 = ["Sonar", "Rupam", "David", "Ankita", "Nidhi"];
let foundStudents = students20.find(student => student.startsWith("A"));
console.log(foundStudents);
// 
//2d array
let students21 = [
  ["Sonar", "Rupam", "David"],
    ["Ankita", "Nidhi", "Riya"]
];
console.log(students21[0][1]); 
// 
// A 2D array 
const seats = [
  ["A1", "A2", "A3"],
  ["B1", "B2", "B3"],
];
console.log(seats[1][2]);      
//  
// Array destructuring
const [first, second, , fourth] = [10, 20, 30, 40];
console.log(first, second, fourth);  
//  
// Swapping values
let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y);   
// 
const nums = [40, 5, 100, 25];
console.log(nums.sort());               
console.log(nums.sort((a, b) => a - b)); 
console.log(nums.find(n => n > 30));   