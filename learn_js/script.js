//console.log("Hello GomyCode");

// inline Comment

//*********  Constants and Variables *********

let num = 5;    //local variable
var num2 = 10;  //global variable

/*
const title = "Mr";
console.log(title);
title = "Mrs";
console.log(title);
let name;
name = "test";
*/

//console.log(name);

//console.log(name);

let firstName = 'Tosin', lastName = 'Tony', age = 20;

/*
console.log(firstName);
console.log(lastName);
console.log(age);

console.log(firstName,lastName,age);
*/

console.log(`Hello ${firstName} ${lastName}, you are ${age} years old.`) // Template literals

console.log("Hello %s %s you are %d years old", firstName, lastName, age) //Substitution streams


//*********  Data Type *********

// primitive and non primitive

// primitive : holds single values e.g strings (text, alphanumeric), numbers(whole number, decimals, bigInts), boolean (true or false)
// non primitive: holds multiple values e.g array, objects.

let name = "I'm Tony";

//let name2 = 'I'm Tony';

let name3 = `I'm Tony`;

let age2 = 10;

let height = 1.75;

let large = 800881925134740598n;

let large1 = 1n;

console.log(large + large1);

let isMale = true;

let isFemale = false;

let notFound;

let nothing = null

console.log(nothing)

//********* Operators *********

// Operator are symbols for performing operations e.g +, -, *; /, =, %, ++, --, **
// Arithemetic operators - +, -, *; /
// Assignment operators -

//modulos: returns remainder of a division.

console.log(5%2);

let value = 5;

//console.log(++value) // increament
//console.log(--value) // decreament

/*
console.log(value**2)

value += 1  // value = value + 1
console.log(value)  
value -= 1     // value = value - 1
console.log(value)  
value /= 1
console.log(value)
value ^= 1
console.log(value)
value *= 1
console.log(value)
value %= 1
console.log(value)
*/


let number1 = 10;
let number2 = 12;

console.log(number2 == number1)
console.log(number2 > number1)
console.log(number2 < number1)
console.log(number2 >= number1)
console.log(number2 <= number1)
console.log(number2 != number1)
console.log(number2 === number1)
console.log(number2 !== number1)