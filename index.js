
// 1. Comments and Documentation
// Single-line comment example
// This prints a message to the console

/* 
   Multi-line comment example
   This block of text is ignored by JavaScript.
*/

console.log("Comments exercise complete!");



// 2. Variable Declaration with let
let firstName = "Clarisse";
let userAge = 42;

console.log("Name:", firstName);
console.log("Age:", userAge);


// 3. Variable Declaration with const
const country = "Uganda";
const pi = 3.14;

console.log("Country:", country);
console.log("PI Value:", pi);


// 4. Checking Data Types using typeof
console.log(typeof firstName);  
console.log(typeof userAge);    
console.log(typeof true);       
console.log(typeof pi);         



// 5. String Data Type
let greeting = "Hello";
let target = "JavaScript";

let message = greeting + " " + target + "!";  
console.log(message);


// 6. Number Data Type 
console.log(5 + 3);     
console.log(10 - 4);    
console.log(6 * 7);     
console.log(20 / 4);    
console.log(2 ** 3);    


// 7. Boolean Data Type
let isLearning = true;
let isTired = false;

console.log("Learning:", isLearning);
console.log("Tired:", isTired);
console.log(isLearning && !isTired);   


// 8. Undefined vs Null
let notAssigned;         
let emptyValue = null;   

console.log(notAssigned);
console.log(emptyValue);



// 9. Using typeof Operator
console.log(typeof notAssigned); 
console.log(typeof emptyValue);  



// 10. Console.log() Practice
console.log("Welcome to Day 1!");
console.log(42);
console.log(true);
console.log("My age is", userAge);
console.log("Learning JavaScript is", "fun");
console.log("Debugging in progress...");
