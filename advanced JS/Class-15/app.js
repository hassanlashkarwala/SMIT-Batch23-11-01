// Here i can create simple object!
// No Class.
// No constructor

// let rider1 = {
//     name: "Ahmed",
//     vehicle: "Bike",
//     deliveries: 5
// };

// let rider2 = {
//     name: "Ali",
//     vehicle: "Car",
//     deliveries: 8
// };

// let rider3 = {
//     name: "Usman",
//     vehicle: "Bike",
//     deliveries: 3
// };

// Now i used Class.

// What is a Class?
// A class is a blueprint or template used to create objects.
// In simple words: Class ek blueprint hoti hai jo define karti hai ke hamare objects ke paas kya properties aur methods hongi.

// What is a Constructor?
// A constructor is a special method of a class that automatically executes when a new object is created.
// In simple words: Constructor ek special method hai jo class ka naya object create hone par automatically execute hota hai. Iska common purpose object ki initial properties set karna hota hai.

// class DeliveryRider {
//     constructor(name, vehicle, deliveries) {
//         this.name = name;
//         this.vehicle = vehicle;
//         this.deliveries = deliveries;
//     }
//     showDetails() {
//         console.log(this.name);
//         console.log(this.vehicle);
//         console.log(this.deliveries);
//     }
// }

// let rider1 = new DeliveryRider("Ahmed", "Bike", 5);
// let rider2 = new DeliveryRider("Ali", "Car", 8);
// let rider3 = new DeliveryRider("Usman", "Bike", 3);

// rider1.showDetails();
// rider2.showDetails();
// rider3.showDetails();

// class GamingCharacter {
//     name = "Player";
//     health = 100;
//     attack() {
//         console.log(`${this.name} + is attacking!`);
//     }
// }
// let player1 = new GamingCharacter();
// let player2 = new GamingCharacter();

// player1.name = "Warrior";
// player2.name = "Archer";

// player1.attack();
// player2.attack();

// new ek naya object create karta hai.
// Constructor automatically execute hota hai.
// Arguments constructor ke parameters ko milte hain.
// Initial properties set ho jati hain

// Now i dont use Constructor
// class Course {
//     name = "HTML";
//     fee = 5000;
// }

// let course = new Course();
// course.name = "JavaScript";
// course.fee = 10000;

class Course {
    constructor(name, fee) {
        this.name = name;
        this.fee = fee;
    }
}
let course = new Course("JavaScript", 10000);