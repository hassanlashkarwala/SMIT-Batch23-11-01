// ======================
// First Class Function 
// ======================

// First-Class Functions means that functions in JavaScript can be treated like other values. They can be assigned to variables, passed as arguments, and returned from other functions.
// First-Class Functions ki three important capabilities
// 1. Assign function to a variable
// 2. Pass function as an argument
// 3. Return a function from another function

// let welcome = function() {
//     console.log("Welcome to SMIT!");
// };
// welcome();

// function greet() {
//     console.log("Hello Hassan!");
// }
// function executeFunction(fn) {
//     fn();
// }
// executeFunction(greet);

// function outerFunction() {
//     return function() {
//         console.log("Hello from returned function!");
//     };
// }
// let result = outerFunction();
// result();

// function calculate(a, b, operation) {
//     return operation(a, b);
// }
// function add(x, y) {
//     return x + y;
// }
// function multiply(x, y) {
//     return x * y;
// }
// console.log(calculate(10, 5, add));
// console.log(calculate(10, 5, multiply));

// explanation:
// 1. calculate function three parameters receive kar raha hai.
// 2. a mein first number aayega.
// 3. b mein second number aayega.
// 4. operation mein function receive hoga.
// 5. operation(a, b) received function ko execute karega.
// 6. Pehli call mein add function pass hua.
// 7. Doosri call mein multiply function pass hua.

// ==========================
//  High-Order function
// ==========================
// A Higher-Order Function is a function that takes another function as an argument, returns a function, or does both.

// simple words:
// Higher-Order Function aisa function hota hai jo:
// Kisi doosre function ko argument ke taur par receive kare.
// Ya kisi doosre function ko return kare.
// Ya dono kaam kare.

// function welcomeMessage() {
//     console.log("Welcome Students!");
// }
// function runFunction(callback) {
//     callback();
// }
// runFunction(welcomeMessage);

function multiplier(number) {
    return function(value) {
        return value * number;
    };

}
let double = multiplier(2);
console.log(double(5));
console.log(double(10));