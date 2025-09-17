const name : string = "Raz";
const roll : number = 12;
let roll1:number | string = 899;
const _class : any = "";

roll1 = "0801111";
console.log(name)

// array dec
const food : (string | number)[] = ['asd', 'sdsa'];
const food2 : [string, number] = ['asd', 'sdsa'];
food.push(56.12);
console.log(food);  

// imlpicit and explicit
let x = 10;
x = "hello" // error  

//explicit
let y : number = 20;
y = "hello" // error 
y = 30; // valid
console.log(x, y);      

// imlpicit and explicit object
let person = {name: "raz", age: 22};
person = {                  
    name: "asd",


    age: 56 
} // valid
person = {name: "asd"} // error
console.log(person);            
let person2 : {name: string, age: number} = {name: "raz", age: 22};
person2 = {                  
    name: "asd",                            
    age: 56 
} // valid
person2 = {name: "asd"} // error
console.log(person2);   


// craete a type
type payLoad = {
    name : string,
    age : number,
    address? : string         // optional       ,
}

const myData : payLoad = {
    name : "raz",
    age : 22,           
    address : "asdasd"     
}   

console.log(myData);



// Function Type

// (param type, param type) : return type
const add = (a:number, b:number) : number => {
    return a + b;
}
// This is return type function
const test = () : number | (string | number)[] => {
    return 10;
}