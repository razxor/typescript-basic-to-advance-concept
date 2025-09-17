"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let dev = {
    name: "raz",
    age: 22,
    address: "asdasd",
};
console.log(dev);
let student = [
    {
        name: "Sumana",
        age: 22,
        address: "asdasd",
    },
];
console.log(student);
const testFunc = () => {
    return true; // since the return type is void, it will not show any error
};
const testFunc2 = () => {
    var a = 6, b = 7;
    var c = a + b; // the ! operator is used to tell typescript that the variable will never be null or undefined
    // console.log(c);
    // return true  // since the return type is never, it will show an error
    // for example infinite loop
    while (true) {
        console.log(c);
    }
};
//# sourceMappingURL=index.js.map