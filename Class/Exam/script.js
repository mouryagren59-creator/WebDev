// let a = 10;
// let b = 10;
// b = 20;
// console.log(a, b);
// console.log(Number("abc"));
// console.log(Number("5") + 2); //Mourya's Blessings
// console.log("5" - 2);
// console.log("5" * 2);
// console.log("5" / 2);

// Function Declaration
// function add(a, b) {
// return a + b;
// }

// const multiply = function (a, b) {
// return a * b;
// };

// // Arrow Function (ES6)

// const square = (n) => n * n;
// console.log(add(4, 5));
// console.log(multiply(4, 5));
// console.log(square(6));
// const nums = [40, 5, 100, 25];

// console.log(nums.sort());
// console.log(nums.sort((a, b) => a - b));
// console.log(nums.find(n => n > 30));

// const seats = [
//     //0     1     2
//     ["A1", "A2", "A3"], // 0
//     ["B1", "B2", "B3"], // 1
// ];
// console.log(seats[1][2]);

const [first, second, , fourth] = [10, 20, 30, 40];
console.log(first, second, fourth); // 10 20 40

// Swapping values - no temp variable needed
let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y);