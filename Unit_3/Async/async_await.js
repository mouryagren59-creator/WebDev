// async function getData(){
//     setTimeout(() => {
//         console.log("Data fetched");
//     }, 3000);
// }
// getData();
// let data = getData();
// Output: Data fetched (after 3 seconds)
//  
//await-?
// console.log("Before async function call");
async function getData() {
    return "Hello World";
}
// async function main() {
//     const result = await getData();
//     console.log(result);
// }
// main();
// console.log("This will run before the async function completes");
//fetch api
console.log("Before async function call");
async function getData(){

    //it will return a fake data from this url
    //step-1 get request -async operation
    let res=  await fetch("https://jsonplaceholder.typicode.com/todos/2"); //await is used to wait for the promise to resolve')

    //parse the response to json -async operation
    let data =  await res.json(); //await is used to wait for the promise to resolve 
    // console.log(res); //Promise { <pending> } -fetch is an async operation
    console.log(data); //the actual data fetched from the API
 
}
let op = getData();
console.log("This will run before the async function completes");