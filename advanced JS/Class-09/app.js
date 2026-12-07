// Set: A Set is a collection of unique values. It does not allow duplicate values.

// let numbers = [10, 20, 20, 30, 30, 40];
// console.log(numbers);

// for(let number of numbers){
//     console.log(number);
// }

// but now we want!
// ke array me jitni bh values hen sab aik baar ai koi bh value repeat na ho.

// let numbers = new Set([10, 20, 20, 30, 30, 40])
// console.log(numbers);
// console.log(numbers.size);

// let fruits = new Set();
// // console.log(fruits);

// fruits.add("Apple");
// fruits.add("Mango");
// fruits.add("Banana");
// console.log(fruits);

// now i can add duplicate thing.

// has(): Check karta hai ke koi value Set mein available hai ya nahi.

// let checkName = new Set(["Ali", "Ahmed", "Naeem"])
// console.log(checkName.has("Ali"));

// now i can delete the value
// let deletedItem = new Set(["Ali", "Ahmed", "Sara"])

// deletedItem.delete("Ali")

// console.log(deletedItem);

// Your task: remove the duplicate emails.

// let emails = [
//     "ali@gmail.com",
//     "sara@gmail.com",
//     "ali@gmail.com",
//     "ahmed@gmail.com",
//     "sara@gmail.com",
//     "hassan@gmail.com"
// ];

// let uniqueEmails = new Set(emails);
// console.log(uniqueEmails);

// let finalEmails = [...uniqueEmails];
// console.log(finalEmails);

// Map: A Map is a collection of key-value pairs where each key is unique and can be of any data type.

// create an empty Map()
// let myMap = new Map();
// console.log(myMap);

// let student = new Map();

// student.set("name", "Hassan");
// student.set("age", 22);
// student.set("course", "MERN Stack");

// console.log(student);
// student.set("name", "bilal");
// console.log(student);

// Initial values
// let user = new Map([
//     ["name", "Ali"],
//     ["age", 20],
//     ["city", "Karachi"]
// ]);

// console.log(user);

// get(): Key ki value retrieve karta hai.

// one more important feature in Map()
// Map Keys Can Be Any Data Type

// Object mein normally keys strings ya symbols hoti hain, jabke Map mein keys kisi bhi data type ki ho sakti hain.

// let studentMarks = new Map();

// studentMarks.set(101, 85);
// studentMarks.set(102, 90);
// studentMarks.set(103, 78);

// console.log(studentMarks.get(102));

let student = new Map([
    ["name", "Hassan"],
    ["age", 22],
    ["course", "MERN Stack"]
]);

// for(let [key, value] of student){
//     console.log(key, value); 
// }

console.log(student.keys());
console.log(student.values());
console.log(student.entries());