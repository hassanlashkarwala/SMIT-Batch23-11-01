// ===================================
// localStorage vs sessionStorage
// ===================================

// first we can learn: Browser storage.

// Browser Storage: Browser Storage is a mechanism that allows web applications to store data inside the user's browser.

// Jab hum koi website banate hain, toh kabhi humein user ka kuch data save rakhna hota hai.

// so now the question is, where i saved the data?

// I think in variable? but one problem is when the page is refresh i lost the data.

// let userName = "Hassan";
// console.log(userName);

// Now the actual problem is.
// let usernameInput = document.getElementById("username");
// let saveBtn = document.getElementById("saveBtn");

// saveBtn.addEventListener("click", function() {

//     let userName = usernameInput.value;
//     console.log(userName);

// });

// Local Storage: localStorage is a feature of the browser's Web Storage API.
// This means it is a built-in browser functionality provided by JavaScript-enabled web browsers.

// For example, the following browsers support localStorage:
// Google Chrome
// Mozilla Firefox
// Microsoft Edge
// Safari
// You can access and use localStorage through JavaScript in any of these browsers.

// localStorage is a browser storage feature that allows websites to store key-value data persistently in the user's browser.

// Now we can used localStorage.
// SYNTAX:
// localStorage.setItem("key", "value"); 

// // // localStorage.setItem("country", "Pakistan");
// localStorage.setItem("username", "Hassan");
// let username = localStorage.getItem("username");
// console.log(username);

// remove the item.
// localStorage.removeItem("username");

// one problem is! when i stored age in localStorage 

// localStorage.setItem("age", 20);
// let age = localStorage.getItem("age");
// localStorage.removeItem("age")
// console.log(age);
// console.log(typeof age);

// Two important method.
// JSON.stringify(): Converts a JavaScript object or array into a JSON string.
// JSON.parse(): Converts a valid JSON string back into a JavaScript value, such as an object or array.

// let student = {
//     name: "Ali",
//     age: 20,
//     course: "Web Development"
// };
// console.log(typeof student);

// let studentData = JSON.stringify(student);
// console.log(studentData);
// console.log(typeof studentData);

// let savedData = '{"name":"Ali","age":20,"course":"Web Development"}';
// let student = JSON.parse(savedData);

// console.log(student.name);
// console.log(student.age);
// console.log(typeof student);