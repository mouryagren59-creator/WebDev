
// callback :it is a function that is passed as an argument to 
// another function and is executed after some operation has been completed. 
// It allows us to handle asynchronous operations in JavaScript.
function greet(name) {
    console.log("Hello " + name);
}
// greet("Rupam Sah");

function userInput(callback) {
    const name = "shivam";
    callback(name);
}
userInput(greet);

setTimeout(greet, 5000, "rupam");
function sum(a,b){
    console.log(a+b);
}
sum(5,10);
function multiply(a,b){
    console.log(a*b);
}
function calculate(a,b,callback){
    callback(a,b);
}
calculate(5,10,sum);
calculate(5,10,multiply);

//If we always want to do the same thing, we don't need a callback. 
// But if we want to give different actions to a function, we use a callback.”


calculate(5,10,(a,b)=>{
    console.log(a+b);
});

setTimeout(greet, 1000, "shivam");


// callback


function hello() {
    console.log("Hello");
}

function callFunction(callback) {
    callback();
}
callFunction(hello);


function downloadFile(callback) {
    
    console.log("Downloading file...");
   
    // Imagine download takes some time

    callback();
}

function completed() {
    console.log("Download completed");
}

downloadFile(completed);


function printData1(callback) {
    console.log("Data 1");

    callback();
    // printData2();
}


function printData2() {
    console.log("Data 2");

    printData3();
}

function printData3() {
    console.log("Data 3");
}

printData1(printData2);
// Then why learn/use a callback?

// Because a callback lets us decide what function should run next.


// callback hell : it is a situation where multiple nested callbacks are used,
// making the code difficult to read and maintain.
// where each callback is nested inside the previous one, 
// resulting in a complex and hard-to-follow flow of execution.


// callback hell example
function getData1(callback) {
    setTimeout(() => {
        console.log("Data 1");
        callback();
    }, 10000);
}

function getData2(callback) {
    setTimeout(() => {
        console.log("Data 2");
        callback();
    }, 8000);
}

function getData3(callback) {
    setTimeout(() => {
        console.log("Data 3");
        callback();
    }, 20000);
}
getData1(() => {
    console.log("Data 1 received");
});
getData2(() => {
    console.log("Data 2 received");
});
getData3(() => {
    console.log("All data received");
});

getData1(() => {
    console.log("Data 1 received");
    getData2(() => {
        console.log("Data 2 received");
        getData3(() => {
            console.log("All data received");
        });
    });
});


// Promise : it is an object that represents the eventual completion 
// (or failure) of an asynchronous operation and its resulting value.
// A Promise is an object that represents the result of a 
// task that will finish in the future

// Pending
//    |
// Success → Fulfilled
//    OR
// Failure → Rejected

let a = 10;
let b = 20;
let c = 30;
let d = 40;
let e = a + b + c + d;
console.log(e);
console.log("Data received");


let promises = new Promise((res, rej) => {

    setTimeout(() => {
        res("Data  received");
    }, 2000);
    
});

// How do we get the result?

// We use .then().


Promise.then((result) => {
    console.log(result);
});

setTimeout(() => {
    console.log("Data received");
}, 2000);


let promises = new Promise((res, rej) => {
    let a = 10;
    let b = 20;
    let c = 30;
    let d = 40

    setTimeout(() => {
        res(a + b + c + d);
    }, 2000);
});

Promise.then((result) => {
    console.log(result);
});


// resolve() means success, and .then() receives the successful result.


// Promise
//    |
// resolve()
//    |
// .then()
//    |
// Data received


// Promise with success and failure


let Promise = new Promise((resolve, reject) => {

    let success = false;

    if (success) {
        resolve("Data received successfully");
    } else {
        reject("Failed to get data");
    }

});

Promise
    .then((result1) => {
        console.log(result1);
    })
    .catch((error) => {
        console.log(error);
    });


// callback hell example
function getData1(callback) {
    setTimeout(() => {
        console.log("Data 1");
        callback();
    }, 2000);
}
function getData2(callback) {
    setTimeout(() => {
        console.log("Data 2");
        callback();
    }, 2000);
}
function getData3(callback) {
    setTimeout(() => {
        console.log("Data 3");
        callback();
    }, 2000);
}
getData1(() => {
    console.log("Data 1 received");
    getData2(() => {
        console.log("Data 2 received");
        getData3(() => {
            console.log("All data received");
        });
    });
});


// convert to promises

function getData1() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = true;

            if (success) {
                console.log("Data 1");
                resolve("Data 1 received");
            } else {
                reject("Data 1 failed");
            }

        }, 5000);
    });
}


function getData2() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = false;

            if (success) {
                console.log("Data 2");
                resolve("Data 2 received");
            } else {
                reject("Data 2 failed");
            }

        }, 5000);
    });
}


function getData3() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = false;

            if (success) {
                console.log("Data 3");
                resolve("Data 3 received");
            } else {
                reject("Data 3 failed");
            }

        }, 5000);
    });
}


getData1()
    .then((result) => {
        console.log(result);
        return getData2();
    })
    .then((result) => {
        console.log(result);
        return getData3();
    })
    .then((result) => {
        console.log(result);
        console.log("All data received");
    })
    .catch((error) => {
        console.log(error);
    });


// real time exmaple of Promise

function getData() {

    return new Promise((resolve, reject) => {
        let success = false;
        setTimeout(() => {
            if (success) {
                resolve("Data received");
            }
            else {
                reject("Data not received");
            } 
        }, 6000);

    });
}

console.log("Start");

getData()
    .then((data1) => {
        console.log(data1);
    })
    .catch((error) => {
        console.log(error);
    });

console.log("End");


let Promise = new Promise((resolve, reject) => {
    // console.log("Promise is pending");
    let condition = true;
 
    if (condition) {
        console.log("Promise is pending");
    resolve("Promise is resolved");
    } else {
        // reject("Promise is rejected");
    } 
});
