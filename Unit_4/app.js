// Your code demonstrates three ways to read a file in Node.js:
// 1. Callback method
// 2. Promise method
// 3. Async/await method
// Import the File System module
// const fs = require('fs');

// // CALLBACK METHOD
// // console.log("CALLBACK METHOD");

// // fs.readFile('a.txt', 'utf8', (err, data) => {
// //     if (err) {
// //         return console.log(err);
// //     }

// //     console.log(data);
// // });

// function myCallback(err, data) {
//     if (err) {
//         return console.log(err);
//     }

//     console.log(data);
// }

// fs.readFile('a.txt', 'utf8', myCallback);

// // PROMISE METHOD
// console.log(" PROMISE METHOD");

// fs.promises.readFile('a.txt', 'utf8')
//     .then(data => {
//         console.log(data);
//     })
//     .catch(err => {
//         console.log(err);
//     });

// // //ASYNC-AWAIT METHOD
// console.log("ASYNC-AWAIT METHOD");

// async function show() {
//     try {
//         const data = await fs.promises.readFile('a.txt', 'utf8');

//         console.log(data);
//     }
//     catch (err) {
//         console.log(err.message);
//     }
// }
// show();

//2nd program

// const add = require('./math');
// const fs = require('fs');

// import fs from 'node:fs';
// import { add } from './math.js';
// console.log(add(2, 3));
// console.log(sub(5, 3));


// fs.readFile('a.txt', 'utf8', function(error, data) {
//     if (error) {
//         console.log(error);
//     } else {
//         console.log(data);
//     }
// });

// Note
// npm	Node Package Manager
// init	Initialize a new Node.js project
// -y	Automatically answer "yes" to the setup questions
