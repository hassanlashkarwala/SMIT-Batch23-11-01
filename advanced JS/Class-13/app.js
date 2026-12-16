// This keyword in JS 
// In simple words: this JavaScript ka keyword hai jo current execution context ko refer karta hai. Iski value depend karti hai ke function kis tarah call hua hai.

// ex: 
// const student = {
//   name: "Ali",
//   showName: function () {
//     console.log(this.name);
//   }
// };
// student.showName();

// ex: 2
// const user1 = {
//   name: "Ahmed",
//   greet: function () {
//     console.log(this.name);
//   }
// };
// const user2 = {
//   name: "Sara"
// };
// user2.greet();


// this ki value function call par depend kyun karti hai?
// const user1 = {
//   name: "Ali",
//   greet: function () {
//     console.log("Hello " + this.name);
//   }
// };
// const user2 = {
//   name: "Ahmed"
// };
// user1.greet();

// one more thing abhi greet ju call hua hai. object ke through hua hai right!
// isko function ki tarah kese call kare? 

// const greetFunction = user1.greet;
// greetFunction();

// ===================
// Call() Method
// ===================

// call() ek aisa method hai jo kisi function ko immediately execute karta hai aur hum khud decide karte hain ke us function ke andar this kis object ko refer karega.
// Call ki madad se hum ek function ko kisi doosre object ke context mein chala sakte hain.

// SYNTAX:
// functionName.call(thisArg, arg1, arg2);

// ex: 
// const user1 = {
//   name: "Ali"
// };

// const user2 = {
//   name: "Ahmed"
// };

// function greet() {
//   console.log("Hello " + this.name);
// }

// greet.call(user1);
// greet.call(user2);

// ex: 03 
// function introduce(city, profession) {
//   console.log(`My name is ${this.name}, I live in ${city} and I am a ${profession}`);
// }

// const user = {
//   name: "Ali"
// };

// introduce.call(user, "Karachi", "Developer");
// Pehla argument this ke liye hai. Baqi arguments individually pass hote hain.



// Apply() Method
//  apply() bhi call() ki tarah function ko immediately execute karta hai aur this ki value set karta hai.

// Difference sirf arguments pass karne ka hai.
// call() arguments individually leta hai.
// apply() arguments ko array ki form mein leta hai.

// Syntax
// functionName.apply(thisArg, [arg1, arg2]);

const user = {
  name: "Ali"
};
function introduce(city, age) {
  console.log(
    `${this.name} is ${age} years old and lives in ${city}`
  );
}
introduce.apply(user, ["Karachi", 22]);