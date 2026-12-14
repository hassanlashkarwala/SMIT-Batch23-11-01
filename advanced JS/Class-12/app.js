// Callback Function:
// A Callback Function is a function passed as an argument to another function, which is then invoked by the receiving function.

// Synchronous Callbacks 
// Synchronous code executes one operation at a time, in sequence.
// Simple words: Synchronous execution mein JavaScript ek operation complete karti hai, phir next operation ki taraf jaati hai.

// Simple ex:
// let welcome = function(){
//     console.log("hello anas");
// };

// let mssg = function(Callback){
//     Callback();
// };
// mssg(welcome);

// function placeOrder(callback) {
//     console.log("Your order has been placed!");
//     callback();
// }
// function sendConfirmation() {
//     console.log("Confirmation message sent!");
// }
// placeOrder(sendConfirmation);

// Callback with parameters
// function calculate(a, b, callback) {
//     let result = a + b;
//     callback(result);
// }
// function showResult(value) {
//     console.log(value);
// }
// calculate(10, 20, showResult);

// Anonymous Callback Function :
// Anonymous ka matlab: function ka apna naam nahi hota.

// function performTask(callback) {
//     callback();
// }
// performTask(function() {
//     console.log("Task completed!");
// });

// function process(callback) {
//     callback();
// }
// process(() => {
//     console.log("Hello Students!");
// });

// let students = ["Ali", "Ahmed", "Sara"];

// students.forEach((student) => {
//     console.log(student);
// });

// let ages = [12, 18, 25, 15, 30];
// let adults = ages.filter((age) => {
//     return age <= 18;
// });

// console.log(adults);

// IMPORTANT:
// forEach, map aur filter Higher-Order Functions hain.
// Inke andar jo function pass hota hai woh callback hai.
// Ye callbacks in examples mein synchronously execute hote hain.

// Asynchronous Callbacks 
// Asynchronous operations allow JavaScript to continue executing other code while waiting for an operation to complete.
// Simple words: Asynchronous ka matlab hai ke kuch operations complete hone ka wait karte hue JavaScript doosra code execute kar sakti hai.

// console.log("Start");
// setTimeout(function() {
//     console.log("Hello Students!");
// }, 2000);

// console.log("End");

function showNotification(message, callback) {
    console.log("Notification:", message);
    setTimeout(() => {
        callback();
    }, 2000);
}

function closeNotification() {
    console.log("Notification closed!");
}
showNotification("Your order is confirmed!", closeNotification);

// Real-life examples:
// Timer complete hone ka wait.
// API se response aane ka wait.
// Server se data receive karna.
// User interaction ka wait.