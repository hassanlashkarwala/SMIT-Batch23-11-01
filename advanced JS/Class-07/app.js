// What is sessionStorage?
// ===================
// SESSION STORAGE: 
// ===================
//sessionStorage stores key-value data for the duration of a browser tab's page session.

// const session = sessionStorage;
// session.setItem("name", "Hassan");
// session.setItem("course", "JavaScript");
// session.setItem("age", "22");

// const name = session.getItem("name");
// const course = session.getItem("course");
// const age = session.getItem("age");
// console.log(name);
// console.log(course);
// console.log(age);

// Now we can move on new topic...
// this is called destructuring
// Destructuring is a JavaScript feature that allows us to extract values from arrays or properties from objects and store them in separate variables

// Destructuring JavaScript ka feature hai jiski help se hum array ya object ke andar mojood values ko easily extract karke separate variables mein store kar sakte hain.

// let student = {
//     name: "Hassan",
//     age: 22,
//     course: "MERN Stack"
// };
// let name = student.name;
// let age = student.age;
// let course = student.course;

// console.log(name);
// console.log(age);
// console.log(course);
// Simple object and simple we can access each property.

// destructuring... 
// let student = {
//     name: "Hassan",
//     age: 22,
//     course: "MERN Stack"
// };

// let {name, age, course} = student;
// console.log(name);
// console.log(age);
// console.log(course);

// let colors = ["Red", "Green", "Blue", "Yellow"];
// let [firstColor, , thirdColor] = colors;

// console.log(firstColor);
// console.log(thirdColor);

// Assign default value in an array

// let student = ["Ahmed"];
// let [name, age = 18, course = "Not Selected"] = student;

// console.log(name);
// console.log(age);
// console.log(course);

// let student = {
//     name: "Sara",
//     age: 20,
//     course: "MERN Stack"
// };
// let { name: studentName, age: studentAge } = student;

// console.log(studentName);
// console.log(studentAge);

// function showUser({ name, age, city }) {
//     console.log("Name:", name);
//     console.log("Age:", age);
//     console.log("City:", city);
// }

// let user = {
//     name: "Hassan",
//     age: 22,
//     city: "Karachi"
// };
// showUser(user);

// ===================
// REST OPERATOR: 
// ===================
// The Rest operator collects multiple remaining elements or properties into a single array or object

// let numbers = [10, 20, 30, 40, 50];

// let [first, second, ...remainingNumbers] = numbers;
// console.log(first);
// console.log(second);
// console.log(remainingNumbers);

// let student = {
//     name: "Ali",
//     age: 21,
//     course: "MERN Stack",
//     city: "Karachi",
//     campus: "North Karachi"
// };

// let { name, ...otherDetails } = student;

// console.log(name);
// // console.log(age);
// console.log(otherDetails);

// function introduceTeam(teamName, ...members) {
//     console.log("Team:", teamName);
//     console.log("Members:", members);
// }

// introduceTeam("Frontend Team", "Ali", "Sara", "Ahmed", "Hassan");

// ==================
// SPREAD OPERATOR: 
// ==================
// The Spread operator expands the elements of an iterable or the properties of an object into individual elements or properties.

// Main difference of rest & spread operator:
// - Rest: Multiple values ko collect karta hai.
// - Spread: Multiple values ko expand karta hai.

// without used spread
// let frontend = ["HTML", "CSS", "JavaScript"];
// let backend = ["Node.js", "Express", "MongoDB"];
// let courses = frontend.concat(backend);
// console.log(courses);

// now we can work spread
let frontend = ["HTML", "CSS", "JavaScript"];
let backend = ["Node.js", "Express", "MongoDB"];
let courses = [...frontend, ...backend];
console.log(courses);