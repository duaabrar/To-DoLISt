//Global Scope
// let a = 10;
// function test() { console.log(a); } // 10
// test(); // function call

//Function Scope
// function f(){
//   var x = 5;
// }
// console.log(x); 

//Block Scope
// if(true){
//   let b = 2;
//   const c = 3;
// }
// console.log(b); 

//Hoisting (var vs let/const)
//var hoisting
// console.log(x); // undefined
// var x = 10;

//let/const hoisting
// console.log(y); // ReferenceError
// let y = 10;

//Closures
// function outer(){
//   let count = 0;
//   return function inner(){
//     count++;
//     return count;
//   }
// }
// const counter = outer();
// console.log(counter()); // 1
// console.log(counter()); // 2
 
//this behavior
// const user = {
//   name: "Dua",
//   greet(){ console.log(this.name); }
// };
// user.greet(); // Dua 

//Normal function call
// function show(){ console.log(this); }
// show(); 
// In strict mode: this = undefined
// Otherwise: this = window (browser)

// Arrow function
// does NOT have its own this
// takes this from parent (lexical this)
// const obj = {
//   name: "Dua",
//   greet: () => console.log(this.name)
// };
// obj.greet(); // usually undefined (because this is not obj)

// Normal function
// has its own this depending on call
// const obj = {
//   name: "Dua",
//   greet: function(){ console.log(this.name); }
// };
// obj.greet(); // Dua

// call, apply, bind
// Calls function immediately, arguments separately.
// function intro(city){ console.log(this.name, city); }
// intro.call({name:"Dua"}, "Lahore");

// apply
// Same as call, but args in array.
// intro.apply({name:"Dua"}, ["Lahore"]);

//Does NOT call immediately. Returns a new function.
// const newFn = intro.bind({name:"Dua"}, "Lahore");
// newFn();

// inside setTimeout, normal function loses this.
// setTimeout(function(){
//   console.log(this.name);
// }.bind(this), 1000);

// Callbacks
// A function passed into another function, runs later.
// function fetchData(cb){
//   setTimeout(() => cb("Data"), 1000);
// }
// fetchData((res) => console.log(res));

// Promises
// Promise represents future value: pending ...fulfilled/rejected
// const p = new Promise((resolve, reject) => {
//   resolve("Done");
// });
// p.then(console.log).catch(console.log);

// async/await
// Syntactic sugar over promises (cleaner).
// async function run(){
//   const res = await Promise.resolve("Hello");
//   console.log(res);
// }
// run();

// Error Handling (async)
// Use try/catch
// async function run(){
//   try{
//     const res = await Promise.reject("Error!");
//     console.log(res);
//   } catch(e){
//     console.log("Caught:", e);
//   }
// }
// run();

// Convert callback-based function to Promise
// function getUser(cb){
//   setTimeout(() => cb("Dua"), 500);
// }
// Convert:
// function getUserPromise(){
//   return new Promise((resolve) => {
//     setTimeout(() => resolve("Dua"), 500);
//   });
// }
// getUserPromise().then(console.log);

// Predict output of async code
// console.log("A");
// setTimeout(() => console.log("B"), 0);
// Promise.resolve().then(() => console.log("C"));
// console.log("D");

// map, filter, reduce
//map
// [1,2,3].map(n => n*2); // [2,4,6]
//filter
// [1,2,3,4].filter(n => n%2===0); // [2,4]
//reduce
// [1,2,3].reduce((sum,n)=>sum+n,0); // 6

// Spread operator ...
// const a = [1,2];
// const b = [...a, 3]; // [1,2,3]

// const obj = {a:1};
// const obj2 = {...obj, b:2};

// Shallow copy (nested shared)
// const obj1 = {name:"Dua", addr:{city:"Lahore"}};
// const obj2 = {...obj1};
// obj2.addr.city = "Karachi";
// console.log(obj1.addr.city); // Karachi (changed!)

// Deep copy (basic way)
// const deep = JSON.parse(JSON.stringify(obj1));

// // Swap two strings without temp variable
// let a = "hello";
// let b = "world";

// [a, b] = [b, a];
// console.log(a, b); // world hello

// Find duplicate characters in a string
// function duplicates(str){
//   const freq = {};
//   const dup = [];
  
//   for(const ch of str){
//     freq[ch] = (freq[ch] || 0) + 1;
//   }
//   for(const ch in freq){
//     if(freq[ch] > 1) dup.push(ch);
//   }
//   return dup;
// }

// console.log(duplicates("programming")); 
// // example output: ["r","g","m"]










