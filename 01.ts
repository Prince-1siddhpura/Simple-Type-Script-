//  npm init : backend initialize karne ke liye
// npm install typescript --save-dev : typescript install karne ke liye
// npx tsc --init : tsconfig.json file create karne ke liye
// npx tsc : typescript compile karne ke liye
// npx tsc --watch : typescript compile karne ke liye aur watch mode me run karne ke liye
// npm i -g typescript : typescript globally install karne ke liye
// tsc --version : typescript version check karne ke liye
// node file name.js : javascript file run karne ke liye
let my_name_is:string = "Prince Siddhpura" 
let my_age:number = 22
let my_height:number = 5.8
let is_married:boolean = false
let array_of_numbers:number[] = [1,2,3,4,5]
let array_of_strings:string[] = ["Prince","Siddhpura"]
let array_of_any:any[] = [1,"Prince",true]
console.log(my_name_is)
console.log(my_age)
console.log(my_height)
console.log(is_married)
console.log(array_of_numbers)
console.log(array_of_strings)
console.log(array_of_any)

// enum  
enum Color {
    Red,
    Green,
    Blue
}
let my_color:Color = Color.Green
let my_color_name:string = Color[my_color]
console.log(my_color)
console.log(my_color_name)

// function with return value and return type
function add_numbers(a:number,b:number):number{
    return a+b
}
add_numbers(5,10)
console.log(add_numbers(5,10));

// not resturn value and not any return type
function add_numbers_with_default_value(a:number,b:number=10):void {
  console.log(a+b)
}
console.log(add_numbers_with_default_value(5))


let Null : null = null
let Undefined : undefined = undefined
console.log(Null,Undefined)


let greet = function(name:string,surname?:string):string{
   
  if (surname) {
    return `Hello ${name} ${surname}`
  }
  return `Hello ${name}`
}
greet("Prince","Siddhpura")
greet("Prince")


//rest parameters 
const printNumbers = (...nums: number[]): void => {
  nums.forEach(n => console.log(n));
};
printNumbers(1, 2, 3); // 1, 2, 3


const divideNumbers = (a: number, b: number): number => {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}
console.log(divideNumbers(10, 2)); // 5

let calculate : (a:number,b:number,c?:number) => number = function(a:number,b:number,c?:number):number{
  if (c) {
    return a + b + c;
  }
  return a + b;
}
console.log(calculate(5, 10)); // 15

let calculate_with_default_value : (a:number,b:number,c?:number) => number = function(a:number,b:number,c:number=10):number{
  return a + b + c;
} 
console.log(calculate_with_default_value(5, 10)); // 25

let cacl : (a:number,b:number)=>number 
cacl = add_numbers
console.log(cacl(5,10))

interface Person {
  name: string;
  age: number;
  email?: string; //optional property
  greet(): void;
  readonly id: number; //readonly property
}

let person1 : Person = {
  name: "Prince",
  age: 22,
  email: "optional email",
  greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  },
  id: 1
}
person1.greet();
let {name,age} = person1;
console.log(name,age);

person1.name = "Siddhpura"
console.log(person1.name)
// person1.id = 2 // Error: Cannot assign to 'id' because it is a read-only property.
console.log(person1.id)


type Point = {
  x: number;
  y: number;
};

let point1: Point = { x: 10, y: 20 };
console.log(point1.x, point1.y);

type Id =   number | string;


let userId: Id = 123;
console.log(userId); // 123

let userId2: Id = "abc";
console.log(userId2); // "abc"



// type vs interface
// => Type aliases can represent primitive types, union types, and intersection types, while interfaces are primarily used for defining object shapes and can be extended or implemented by classes.

//interface example:-

interface Animal {
  name: string;
  sound(): void;
}

interface Dog extends Animal {
  breed: string;
}
console.log("Interface Example:");
let dog: Dog = {
  name: "Buddy",
  breed: "Golden Retriever",
  sound() {
    console.log("Woof!",this.name,this.breed);
  }
};
dog.sound(); // Output: Woof!



//Union types example (OR):-
type Status = "success" | "error" | "loading";
function handleStatus(status: Status) {
  if (status === "success") { 
    console.log("Operation completed successfully.");
  } else if (status === "error") {
    console.log("An error occurred.");
  } else {
    console.log("Operation is loading.");
  }
}
handleStatus("success"); // Output: Operation completed successfully.
handleStatus("error"); // Output: An error occurred.
handleStatus("loading"); // Output: Operation is loading.


//Intersection types example (AND):-
interface Person1 {
  name: string;
  age: number;
}
interface Employee {
  employeeId: number;
}
const employee: Person1 & Employee = {
  name: "Alice",
  age: 30,  
  employeeId: 12345
};
console.log(employee.name, employee.age, employee.employeeId); // Output: Alice 30 12345



//type assertion exampleL:-
const someValue: unknown = "Hello, TypeScript!";
// Using 'as' syntax for type assertion
const strLength: number = (someValue as string).length;
console.log(strLength); // Output: 18
//<> with 
const strLength2: number = (<string>someValue).length;
console.log(strLength2); // Output: 18

//type guard example:-
function proccessValue(value: string | number) {
  if (typeof value === "string") {
    console.log("String value:", value.toUpperCase());
  } else {
    console.log("Number value:", value.toFixed(2));
  }
}
proccessValue("hello");


//interface guard example:-
interface Bird {
  fly(): void;
}
interface Fish {
  swim(): void;
}
function move(animal: Bird | Fish) {
  if ("fly" in animal) {
    animal.fly();
  } else {
    animal.swim();
  } 
}
move({ fly: () => console.log("Flying") }); // Output: Flying
move({ swim: () => console.log("Swimming") }); // Output: Swimming