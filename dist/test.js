"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const name = "Raz";
const roll = 12;
let roll1 = 899;
const _class = "";
roll1 = "0801111";
console.log(name);
// array dec
const food = ['asd', 'sdsa'];
const food2 = ['asd', 'sdsa'];
food.push(56.12);
console.log(food);
// imlpicit and explicit
let x = 10;
x = "hello"; // error  
//explicit
let y = 20;
y = "hello"; // error 
y = 30; // valid
console.log(x, y);
// imlpicit and explicit object
let person = { name: "raz", age: 22 };
person = {
    name: "asd",
    age: 56
}; // valid
person = { name: "asd" }; // error
console.log(person);
let person2 = { name: "raz", age: 22 };
person2 = {
    name: "asd",
    age: 56
}; // valid
person2 = { name: "asd" }; // error
console.log(person2);
const myData = {
    name: "raz",
    age: 22,
    address: "asdasd"
};
console.log(myData);
// Function Type
// (param type, param type) : return type
const add = (a, b) => {
    return a + b;
};
// This is return type function
const test = () => {
    return 10;
};
//# sourceMappingURL=test.js.map