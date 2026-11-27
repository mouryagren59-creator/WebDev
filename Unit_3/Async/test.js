let a = 10;
let b = 20;
let c = 30;
let d = 40;
let e = a + b + c + d;
console.log(e); // Outputs: 100

let myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Data received");
  }, 2000);
});

// Consume the Promise to see the result
myPromise
  .then((result) => {
    console.log(result);// Outputs: Data received (after 2 seconds)
  })