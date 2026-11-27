// let a = 10;
// let b = 20;
// let c = 30;
// let d = 40;
// let e = a + b + c + d;
// console.log(e);
// console.log("Data Received");

// let promise = new Promise((res, rej) => {
//     let a = 10;
//     let b = 20;
//     let c = 30;
//     let d = 40
//     setTimeout(() => {
//         res(a + b + c + d);
//     }, 2000);
// })

// promise.then((result) => {
//     console.log(result);
// })

function getData() {
    return new Promise((resolve, reject) => {
        let success = false;
        setTimeout(() => {
            if (success) {
                resolve("Data Received");
            }
            else {
                reject("Data not received");
            }
        }, 6000);
    })
}

getData()
    .then((data1) => {
        console.log(data1);
    })
    .catch((error) => {
        console.log(error);
    })
console.log("Start");
console.log("End");