console.log("2");

 
console.log("3"); //Each statement executes in order
 
 
console.log("Start");
 
for (let i = 0; i < 5000000000; i++) {
    // simulate heavy work
}
 
console.log("End");  //The program is blocked while the heavy work runs. 
// //An operation prevents other work from continuing.
// console.log("Another task");
 
// User clicks button
//        |
// Request data from server
//        |
// Server processes request
//        |
// Database query
//        |
// Server sends response
 
// Asynchronous
// Non-blocking
 
// The program can continue doing other work while waiting for an operation.
 
// Callback
 
// A function supplied to another function to be executed later.
console.log("Program started");
 
setTimeout(() => {
    console.log("This runs after 2 seconds");
}, 2000);
 
console.log("Program ended");