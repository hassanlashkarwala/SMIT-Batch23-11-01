// ==================================
// JavaScript Behind The Scenes
// ==================================

// Revision & Introduction 
// What is JavaScript?
// JavaScript is a programming language used to make web pages interactive and dynamic.

// How to JavaScript code run in browser?
// Browser has a JavaScript engine that executes JavaScript code.

// What is function? 
// A function is a reusable block of code designed to perform a specific task. 

// What's the behavior? When i called the function.
// when the function is called, execute the function body code 

// "Hum ab tak JavaScript mein variables, arrays, objects, functions aur DOM manipulation seekh chuke hain. Lekin kya aapne kabhi socha hai ke JavaScript internally hamare code ko execute kaise karti hai?"
// So today the topic is... 

// JavaScript Behind the Scenes refers to understanding how JavaScript works internally, including how code is executed, how memory is managed, and how functions and variables are handled.

// I write the code
// let name = "Hassan";
// function greet() {
//     console.log("Hello " + name);
// }
// greet();

// is code me kiya kiya samjna hai?
// Code ko kaun execute karta hai? 
// Variables memory mein kaise store hote hain?
// Function call hone par kya hota hai?
// JavaScript ko kaise pata chalta hai ke kaunsa code pehle execute karna hai?

// So now the first question is.
// What is JavaScript Engine?
// A JavaScript Engine is a program that reads, processes, and executes JavaScript code.

// In simple words: Hum JavaScript likhte hain, lekin computer directly JavaScript ko machine instructions ki tarah execute nahi karta. Engine is code ko process karke execute karta hai.

// JavaScript Source Code.
// let x = 10;

// Parsing 
// Code is parsed and converted into an internal representation.

// Compilation / Optimization
// Engine prepares executable instructions.

// Execution
// JavaScript code runs. 

// let price = 100;
// let quantity = 3;

// let total = price * quantity;
// console.log(total);

// Is code ko execute karne ki responsibility kiski hai?
// javascript engine.

// JavaScript Runtime: JavaScript Runtime is the environment in which JavaScript code executes.

// Sirf JavaScript Engine hi nahi, balkay kuch additional components bhi hote hain jo JavaScript ko browser mein kaam karne mein help karte hain.
// Browser runtime ke important components:
// 1. JavaScript Engine
// 2. Web APIs
// 3. Callback Queue (Task Queue)
// 4. Microtask Queue
// 5. Event Loop

// suppose i write this code
// console.log("Start");

// setTimeout(function() {
//     console.log("Hello");
// }, 2000);
// console.log("End");
// 1st output: start
// 2nd output: Hello 6 students    /   end in 2nd output 
// 3rd output: start    /     Hello 

// console.log("Start") immediately execute hua.
// setTimeout() browser runtime ki Web API ke through timer schedule karta hai.
// JavaScript aage execute karti rehti hai.
// Timer complete hone par callback queue ke process mein callback schedule hota hai.
// Event Loop callback ko call stack tak pahunchane mein help karta hai jab stack available ho.

// It's most important
// Execution Context: An Execution Context is the environment in which JavaScript code is evaluated and executed.

// Types of Execution Context
// 1. Global Execution Context
// 2. Function Execution Context
// 3. Eval Execution Context

// Global Execution Context (GEC):
// Global Execution Context is the default execution context created when JavaScript code starts executing.

// let name = "Hassan";
// let age = 22;

// console.log(name);
// console.log(age);

// Yahan koi function call nahi ho raha. Ye code global level par execute ho raha hai isliye JavaScript Global Execution Context create karegi.

// Creation vs Execution:
// console.log(a);
// var a = 10;
// console.log(a);

// now used let
// console.log(age);
// let age = 22;
// console.log(age);

// Function Execution Context (FEC) 
// A Function Execution Context is created whenever a function is invoked.

// ex: 
// let name = "Hassan";
// function welcomeUser() {
//     let message = "Welcome";

//     console.log(message);
//     console.log(name);
// }
// welcomeUser();

// 1. Global context create hua.
// 2. name global scope mein available hua.
// 3. welcomeUser function declaration register hui.
// 4. welcomeUser() call hua.
// 5. Function Execution Context create hua.
// 6. message function ke andar initialize hua.
// 7. Function ne global name ko access kiya.
// 8. Function complete hua aur uska execution context stack se remove ho gaya

// Now the turn the Call Stack
// The Call Stack is a data structure that keeps track of function calls during program execution using the Last In, First Out (LIFO) principle.

// In Simple Words:
// Call Stack JavaScript ke andar function calls ko manage karta hai.
// Jab function call hota hai toh uska execution context stack mein push hota hai. Jab function complete hota hai toh woh stack se pop ho jata hai.

// function first() {
//     console.log("First function");
// }

// function second() {
//     console.log("Second function");
// }

// function third() {
//     console.log("Third function");
// }

// first();    // function execute hua create kiya hua? function execution context create ho gaya 
// second();
// third();

// now used nested function
// LIFO = Last In, First Out 
// function first() {
//     console.log("First");

//     second();
// }

// function second() {
//     console.log("Second");

//     third();
// }

// function third() {
//     console.log("Third");
// }
// first();

// 1. Global context push hua.
// 2. first() push hua.
// 3. second() push hua.
// 4. third() push hua.
// 5. third() complete, pop.
// 6. second() complete, pop.
// 7. first() complete, pop.
// 8. Global execution continue hota hai.

// Agar function ke andar function call hota rahe aur termination condition na ho toh kya ho sakta hai?

// Stack overflow error.

// Example:
// function repeat() {
//     repeat();
// }
// repeat();
// Ye infinite recursion eventually maximum call stack size exceed kar degi.

// =============
// HOISTING 
// =============
// What is hoisting? 
// Hoisting is JavaScript's behavior of processing variable and function declarations before executing the code in their respective scope.

// in simple words: Hoisting ka matlab hai ke JavaScript execution se pehle declarations ko process karti hai is wajah se kuch variables aur functions ko unki declaration se pehle access kiya ja sakta hai, lekin ye depend karta hai ke humne unhein kis tarah declare kiya hai.

// ex: 
// console.log(name);
// var name = "Hassan";

// var name;
// console.log(name);
// name = "hassan";

// let declaration hoisting
// console.log(age);
// let age = 22;

// const declaration hoisting
// console.log(city);
// const city = "Karachi";

// function declaration hoisting
// greet();
// function greet() {
//     console.log("Hello Students!");
// }

// sayHello();
// var sayHello = function() {
//     console.log("Hello");
// };

// translate: var sayHello initially undefined hota hai. Jab JavaScript sayHello() execute karti hai, tab ye function nahi hota.

// ============================================
// Scope, Scope Chain & Lexical Environment
// ============================================

// What is scope? 
// Scope determines where variables and functions can be accessed in JavaScript.

// Three types of scope 
// 1. Global Scope
// 2. Function Scope
// 3. Block Scope 

// Which scope?  Global scope
// let username = "Bilal";
// function showName() {
//     console.log(username);
// }
// showName();
// console.log(username);


// Which scope? 
// function greet() {
//     let message = "Welcome Students";
//     console.log(message);
// }
// greet();
// console.log(message);

// if (true) {
//     let age = 22;
//     const name = "Hassan";
//     console.log(age);
//     console.log(name);
// }
// console.log(age);

// if (true) {
//     var a = 10;
//     let b = 20;
// }
// console.log(a);
// console.log(b);

// A Lexical Environment is an internal structure that stores identifier bindings and maintains a reference to its outer lexical environment.

// in simple words: JavaScript ko pata hota hai ke koi variable current scope mein available hai ya kisi outer scope mein.

// let name = "Waseem";
// function outer() {
//     let course = "MERN Stack";
//     function inner() {
//         let batch = "Batch 23";
//         console.log(name);
//         console.log(course);
//         console.log(batch);
//     }
//     inner();
// }
// outer();

// The Scope Chain is the mechanism JavaScript uses to look for variables in the current scope and then in outer lexical environments.

// let city = "Karachi";
// function outer() {
//     console.log(city);
//     let country = "Pakistan";
//     function inner() {
//         let language = "JavaScript";
//         console.log(country);
//         console.log(language);
//     }
//     inner();
// }
// outer();

// now one question is.
// Can the global scope access the language variable?