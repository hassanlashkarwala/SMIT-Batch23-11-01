// class Student = {
//     constructor(name , age ,city) {
//         this.name = name;
//         this.age = age;
//         this.city = city;

//     }
//     myFunction(){
//         console.log(`my name is ${name}`);
//         console.log(`my age is ${age}`);
//         console.log(`my city is ${city}`);
//     }
// }

// let student1 = new Student("muneer",17,"karachi");
// let student2 = new Student("hasan",22,"multan");
// let student3 = new Student("waseem bhai",20,"lahore");

// student1.myFunction();
// student2.myFunction();
// student3.myFunction();

// STATIC CONCEPT
// One thing is important
// Instance properties: Belong to individual objects.
// Static properties: Belong to the class itself.

// Static: Static properties and methods belong to the class itself rather than individual instances of that class.

// class Student {
//   constructor(name) {
//     this.name = name;
//   }
// }

// const student1 = new Student("Ali");
// const student2 = new Student("Ahmed");

// console.log(student1.name);
// console.log(student2.name);


// class Student {
//   static universityName = "Saylani";

//   constructor(name) {
//     this.name = name;
//   }
// }

// const student1 = new Student("Ali");
// const student2 = new Student("Ahmed");

// Static property ko class name se access karte hain:
// console.log(Student.universityName);
// console.log(Student1.universityName);

// console.log(student1.name);
// console.log(student2.name);



// Static Method
class MathHelper {
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

console.log(MathHelper.add(10, 20));
console.log(MathHelper.multiply(5, 4));

// Instance Method
// const helper = new MathHelper();
// console.log(helper.add(10, 20));

// -> Instance method ====> Object se access.
// -> Static method ====> Class se access.