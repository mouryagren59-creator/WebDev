// alert("hlo");
// console.log(window);
// console.log("hello world");
// window.console.log("hello world");
// window.alert("hello world");
// let nam= window.prompt("enter your name");
// console.log(nam);
// 
// console.log(window);
// console.log(window.document);
// console.dir(document);
// console.log(document.body);
// console.dir(document.body);
// console.log(document.head);
// console.dir(document.body.childNodes[1]);
// document.body.style.background="green";
// 
//dom manipulation
//selecting with id->document.getElementbyId();
// let header= document.getElementById("heading");
// console.log(header);
// 
//selecting with class->documents.getelementsbyclassanme();
// let heading1= document.getElementsByClassName("heading-class");
// console.log(heading1);
// console.dir(heading1);
// 
//selecting with tag
//  document.getElementsByTagName()
// 
// let para= document.getElementsByTagName("p");
// console.log(para);
// 
//query selector
// 
//document.querySelector(id/class/tag) //return the first element
//document.querySlectorAll() //return a lsit of node with all matching elemetns
// 
// let query1= document.querySelector("p");
// console.dir(query1);
// 
// let query1= document.querySelectorAll("p");
// console.dir(query1);
// 
// let query1= document.querySelectorAll(".heading-class");
// console.dir(query1);
// 
// let query1= document.querySelectorAll("#myid");
// console.dir(query1);
// 
//propeties-> get , set and change or update the vlaues
//tagName-> returns tag for elements nodes 
//innerText- retuen the text content of all elemts  and its children
//innHTML-> return the text or html contents in the elements
//textContent-> returns textual content and all hidden text
// 
// let query1 = document.querySelectorAll("h4");
// 
// console.log(query1[1].tagName);
// 
// let query1 = document.querySelectorAll("h4");
// 
// console.log(query1[1].tagName);
// 
// console.dir(document.body.firstChild);
// 
// let inner = document.querySelector("div");
// console.log(inner);
// 
// let heading= document.querySelector("h1");
// console.log(heading);
// 
// 
// 
// 
// 
// 
// 
// 
// //dom concept
// // console.log(window);
// // console.dir(window);
// 
// // console.log(window.document);
// // console.dir(window.document);
// 
// // console.log(window.document.body);
// // console.dir(window.document.body);
// 
// // console.log(document.head);
// // console.dir(document.head);
// // document.body.style.background="red";
// // document.body.childNodes[1].innerText="hi tihs is rupam";
// 
// //dom manipulation ->to access the emets to change or modify the content
// //selecting with id->document.getElementbyId();
// 
// // let q1 = document.getElementById("heading-id");
// // console.log(q1); 
// // console.dir(q1); 
// 
// // let q2 = document.getElementsByClassName("heading-class");
// // console.log(q2);
// // // console.dir(q2);
// 
// // let q3 = document.getElementsByTagName("h1");
// // console.log(q3);
// // console.dir(q3);
// 
// 
// //query selector
// 
// // let q4 = document.querySelector("p") //it return the first element
// // console.log(q4);
// 
// // let q5 = document.querySelectorAll("p") //it return the all  element
// // console.log(q5);
// 
// // let q6 = document.querySelectorAll("#heading-id") //it return the first element
// // console.log(q6);
// 
// // let q7 = document.querySelectorAll(".heading-class")
// // console.log(q7);
// // let q8 = document.querySelectorAll(".heading-class") 
// // console.log(q8);
// 
// 
// 
// //properties->where we can check the vlaues and 
// // we can upadte the value and access the vlaues
// 
// // let q9 = document.querySelector("p") //it return the first element
// // console.log(q9);
// 
// // console.log(q9.tagName);
// //
// // console.dir(document.body.lastChild);
// 
// // let q10= document.querySelector("p");
// // console.log(q10);
// // let q11= document.querySelector("div").children[0];
// // console.log(q11);
// 
// //innertext
// 
// // let q12= document.querySelector("h1");
// //  console.log(q12);
// 
// // console.log(q12.innerHTML)
// // console.log(q12.innerText)
// // console.log(q12.innerText="<i>let the html conncept 234</i>");
// // console.log(q12.innerHTML="<i>let the html conncept<i>");