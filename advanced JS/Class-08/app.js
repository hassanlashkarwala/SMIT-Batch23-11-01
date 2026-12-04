// Today Quiz - 4 JS(Chapter 60 to 90).

// revision topics last class.

// let frontend = ["HTML", "CSS", "JavaScript"];
// let backend = ["Node.js", "Express", "MongoDB"];
// let courses = [...frontend, ...backend];

// console.log(frontend);
// console.log(backend);
// console.log(courses);

// now one thing is
// let original = [10, 20, 30];
// let copied = original;
// copied.push(40);

// console.log(original);
// console.log(copied);

// now we can work with spread.
// let original = [10, 20, 30];
// let copied = [...original];
// copied.push(40);

// console.log(original);
// console.log(copied);

// add some elements.
// let numbers = [20, 30, 40];
// let updatedNumbers = [10, ...numbers, 50];

// console.log(numbers);
// console.log(updatedNumbers);

// add some elements in an object and used spread operator

// let obj = {
//     name:"areeb",
//     age:19
// }

// let upDATED = {
//     ...obj,
//     course:"web dev"
// }
// console.log(upDATED);


// now i return the max & min number
// let numbers = [10, 50, 30, 80, 20];

// console.log(Math.max(...numbers));
// console.log(Math.min(...numbers));

// combine all topics in one question.
let student = {
    name: "Hassan",
    age: 22,
    course: "MERN Stack",
    city: "Karachi",
    skills: ["HTML", "CSS", "JavaScript"]
};

// // 1. Object destructuring
let { name, age, course } = student;
console.log(name, age, course);

// // 2. Rest with object destructuring
let { name: studentName, ...otherDetails } = student;

console.log(studentName);
console.log(otherDetails);

// // 3. Spread: Copy and update student
let updatedStudent = {
    ...student,
    city: "Islamabad",
    isActive: true
};

console.log("updatedStudent ==>", updatedStudent);

// // 4. Array destructuring
let [firstSkill, ...remainingSkills] = student.skills;

console.log(firstSkill);
console.log("remaining skills ===>", remainingSkills);

// // 5. Spread: Add new skills
let newSkills = [...student.skills, "React", "Node.js"];
console.log("newSKills ===>", newSkills);

// // 6. Rest: Collect marks
function calculateMarks(...marks) {
    return marks.reduce(function(total, mark) {
        return total + mark;
    }, 0);
}

console.log(calculateMarks(80, 90, 75, 85));