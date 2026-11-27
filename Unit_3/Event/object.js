// let name = "Rupam";
// let age = 25;
// let course = "JavaScript";
// let city = "Chennai"
//  console.log(name);

// name="rahul";
//  console.log(name);

// let student = {
//     name: "Rupam",
//     age: 25,
//     course: "JavaScript"
// };
// console.log(student.name);
// console.log(student.age);
// console.log(student.course);


//We can also use square brackets

// let student = {
//     name: "Rupam",
//     age: 25
// };

// console.log(student["name"]);
// console.log(student["age"]);

//Changing Object Values

// let student = {
//     name: "Rupam",
//     age: 25
// };

// console.log(student.age);

// student.age = 26;

// console.log(student.age);

//Adding a New Property

// let student = {
//     name: "Rupam",
//     age: 25
// };
// student.city = "Chennai";
// console.log(student);

//Deleting a Property

// let student = {
//     name: "Rupam",
//     age: 25,
//     city: "Chennai"
// };

// delete student.city;

// console.log(student);

//Objects Can Contain Different Data Types

// let student = {
//     name: "Rupam",          // String
//     age: 25,               // Number
//     isStudent: true,       // Boolean
//     marks: [80, 90, 85]    // Array
// };

// console.log(student.name);
// console.log(student.age);
// console.log(student.isStudent);
// console.log(student.marks);

//Object with a Function
// let student = {
//     name: "Rupam",

//     greet: function() {
//         console.log("Hello, I am " + this.name); //this refers to the current object.
//     }
// };

// student.greet();

//demo 

// let phone = {
//     brand: "iphone",
//     model: "17",
//     price: 82900,

//     showDetails: function() {
//         console.log("Brand: " + this.brand);
//         console.log("Model: " + this.model);
//         console.log("Price: " + this.price);
//     }
// };

// phone.showDetails();
// phone.price = 99900;
// phone.showDetails();

//Multiple Objects

// let student1 = {
//     name: "Rupam",
//     age: 25
// };

// let student2 = {
//     name: "Priya",
//     age: 21
// };

// console.log(student1.name);
// console.log(student1.age);
// console.log(student2.name);
// console.log(student1.age);

//Objects Inside an Array

let students = [
    {
        name: "Arjun",
        age: 20
    },
    {
        name: "Priya",
        age: 21
    },
    {
        name: "Rahul",
        age: 19
    }
];

console.log(students[0]);
console.log(students[1].name);
console.log(students[2].name);