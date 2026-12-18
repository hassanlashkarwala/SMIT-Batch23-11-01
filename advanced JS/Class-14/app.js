// First-Class Functions kya hote hain? 

// JavaScript mein functions ko values ki tarah treat kar sakte hain. Hum unhein variables mein store, arguments mein pass aur return kar sakte hain.

// Higher-Order Function kya hota hai? 
// A function that accepts another function as an argument or returns a function.

// ex: 01
// High-order function!
// function processTask(callback) {
//     callback();
// }
// function completeTask() {
//     console.log("Task Completed!");
// }
// processTask(completeTask);

// ex: 02 
// function welcome() {
//     console.log("Welcome to SMIT!");
// }
// let greet = welcome;
// greet();

// =====================================
// OOPS (Object-Oriented Programming)
// =====================================

// Object-Oriented Programming (OOP) is a programming paradigm that organizes code around objects, which contain data (properties) and behavior (methods).

// In simple words: OOP ek programming approach hai jisme hum apne code ko objects ki form mein organize karte hain. Har object ke paas apna data aur us data par perform hone wale actions ho sakte hain.
// Object = Data + Behavior 

// let rider = {
//     name: "Ahmed",
//     vehicle: "Bike",
//     deliverOrder: function() {
//         console.log("Order Delivered!");
//     }
// };
// rider.deliverOrder();

// Why we used OOPS ??
// 1. Code ko organize karne ke liye.
// 2. Code reuse karne ke liye.
// 3. Large applications manage karne ke liye.
// 4. Data aur related behavior ko ek jagah rakhne ke liye.
// 5. Code ko maintain aur extend karne ke liye.

// Now we can move: Procedural Programming vs OOP
// Programming karne ke different approaches hote hain.
// We can compare both approaches
// 1. Procedural Programming
// 2. Object-Oriented Programming

// FIRST APPROACH: Procedural Programming approach
// COURSE REGISTRATION SYSTEM
// let studentName = "Ali";
// let courseName = "MERN Stack";
// let fees = 15000;
// function registerStudent() {
//     console.log(studentName + " registered!");
// }
// function showFees() {
//     console.log("Course Fees:", fees);
// }
// registerStudent();
// showFees();

// Data separate variables mein hai.
// Functions separate define hain.
// Program instructions ke sequence mein kaam kar raha hai.

// SECOND APPROACH: Object-Oriented approach
let student = {
    name: "Ali",
    course: "MERN Stack",
    fees: 15000,
    register: function() {
        console.log(this.name + " registered!");
    },
    showFees: function() {
        console.log("Course Fees:", this.fees);
    }
};
student.register();
student.showFees();

// Student ka data ek object mein hai.
// Student ke related functions bhi usi object mein hain.
// this current object ko refer karta hai.