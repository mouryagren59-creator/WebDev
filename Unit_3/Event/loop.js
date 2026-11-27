//Conditions help the program make decisions
//if- if statement is used to make decisions in code
let age = 18;
if (age >= 18) {
    console.log("You can vote");
}

//if-else statement is used to make decisions in code
let num = 7;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

//if-else if-else statement is used to make decisions
let mark = 75;
if (mark >= 90) {
    console.log("Grade A");
} else if (mark >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}

//for loop is used to repeat a block of code a certain
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
//while loop is used to repeat a block of 
// code while a certain condition is true
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
//do-while loop is used to repeat a block
//  of code while a certain condition is true

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);