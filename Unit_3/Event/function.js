//function declaration
// function checkNumber(num) {
//     if (num % 2 === 0) {
//         return "Even";
//     } else {
//         return "Odd";
//     }
// }
// let result = checkNumber(10);
// console.log(result);

//function expression
// const checkNumber = function (num) {
//     if (num % 2 === 0) {
//         return "Even";
//     } else {
//         return "Odd";
//     }
// };
// let result = checkNumber(7);
// console.log(result);


//anonymous function
// const checkNumber = function (num) {
//     if (num % 2 === 0) {
//         return "Even";
//     } else {
//         return "Odd";
//     }
// };

// let result = checkNumber(10);
// console.log(result);

//arrow function
// const checkNumber = (num) => {
//     if (num % 2 === 0) {
//         return "Even";
//     } else {
//         return "Odd";
//     }
// };

// let result = checkNumber(10);
// console.log(result);


//nested function
const checkNumber = function findNumber(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
};

let result = checkNumber(20);
console.log(result);
let result2 = findNumber(15);
console.log(result2);

//function to check palindrome

// function checkPalindrome(num) {
//     let original = num;
//     let reverse = 0;

//     while (num > 0) {
//         let digit = num % 10;
//         reverse = reverse * 10 + digit;
//         num = Math.floor(num / 10);
//     }

//     if (original === reverse) {
//         return "Palindrome";
//     } else {
//         return "Not a Palindrome";
//     }
// }

// let result = checkPalindrome(123);
// let result2 = checkPalindrome(121);
// let result3 = checkPalindrome(12321);
// console.log(result);
// console.log(result2);
// console.log(result3);

//function to check reverse of a number
// function reverseNumber(num) {
//     let reverse = 0;

//     while (num > 0) {
//         let digit = num % 10;
//         reverse = reverse * 10 + digit;
//         num = Math.floor(num / 10);
//     }

//     return reverse;
// }

// let result = reverseNumber(1234);
// console.log(result);

// function factorial(n) {
//   if (n <= 1) return 1;         
//   return n * factorial(n - 1);  
// }
 
// console.log(factorial(5));  