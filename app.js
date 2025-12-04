console.log("PART 1: Variables & Data Types");

// VAR 
var variableVarNum = 10;
console.log("variableVarNum =", variableVarNum, "type:", typeof variableVarNum);

var variableVarStr = "Hi!!!";
console.log("variableVarStr =", variableVarStr, "type:", typeof variableVarStr);

var variableVarBool = true;
console.log("variableVarBool =", variableVarBool, "type:", typeof variableVarBool);

var variableVarUndef = undefined;
console.log("variableVarUndef =", variableVarUndef, "type:", typeof variableVarUndef);

var variableVarNull = null;
console.log("variableVarNull =", variableVarNull, "type:", typeof variableVarNull);

var variableVarArr = [1, 2, 3];
console.log("variableVarArr =", variableVarArr, "type:", typeof variableVarArr);

var variableVarObj = { name: "Steve", age: 21 };
console.log("variableVarObj =", variableVarObj, "type:", typeof variableVarObj);

console.log("------------------------------------------------------------------");

// LET 
let variableLetStr = "Hello";
console.log("variableLetStr =", variableLetStr, "type:", typeof variableLetStr);

let variableLetNum = 42;
console.log("variableLetNum =", variableLetNum, "type:", typeof variableLetNum);

let variableLetBool = false;
console.log("variableLetBool =", variableLetBool, "type:", typeof variableLetBool);

let variableLetUndef = undefined;
console.log("variableLetUndef =", variableLetUndef, "type:", typeof variableLetUndef);

let variableLetNull = null;
console.log("variableLetNull =", variableLetNull, "type:", typeof variableLetNull);

let variableLetArr = [4, 5, 6];
console.log("variableLetArr =", variableLetArr, "type:", typeof variableLetArr);

let variableLetObj = { name: "John", age: 20 };
console.log("variableLetObj =", variableLetObj, "type:", typeof variableLetObj);

console.log("------------------------------------------------------------------");

// CONST 
const variableConstStr = "Wow!!!";
console.log("variableConstStr =", variableConstStr, "type:", typeof variableConstStr);

const variableConstNum = 99;
console.log("variableConstNum =", variableConstNum, "type:", typeof variableConstNum);

const variableConstBool = true;
console.log("variableConstBool =", variableConstBool, "type:", typeof variableConstBool);

const variableConstUndef = undefined;
console.log("variableConstUndef =", variableConstUndef, "type:", typeof variableConstUndef);

const variableConstNull = null;
console.log("variableConstNull =", variableConstNull, "type:", typeof variableConstNull);

const variableConstArr = [7, 8, 9];
console.log("variableConstArr =", variableConstArr, "type:", typeof variableConstArr);

const variableConstObj = { name: "Mark", age: 25 };
console.log("variableConstObj =", variableConstObj, "type:", typeof variableConstObj);

console.log("------------------------------------------------------------------");
console.log("PART 2: String Methods");

const text = " JavaScript is Amazing ";

console.log(".length:", text.length, "- number of characters");
console.log(".toUpperCase():", text.toUpperCase(), "- all letters capitalized");
console.log(".toLowerCase():", text.toLowerCase(), "- all letters lowercase");
console.log(".trim():", text.trim(), "- removed leading and trailing spaces");
console.log(".slice(0,10):", text.slice(0, 10), "- first 10 characters");
console.log(".replace('Amazing','Good'):", text.replace("Amazing", "Good"), "- replaced one word");
console.log(".split(' '):", text.split(" "), "- string turned into array of words");

console.log("------------------------------------------------------------------");
console.log("PART 3: Number Methods");

const num = 123.456;

console.log(".toFixed(2):", num.toFixed(2), "- rounds to 2 decimals");
console.log(".toString():", num.toString(), "- converts number to string");
console.log("parseInt():", parseInt(num), "- integer part only");
console.log("parseFloat():", parseFloat(num), "- converts to float");
console.log("Math.round():", Math.round(num), "- rounds to nearest integer");
console.log("Math.floor():", Math.floor(num), "- rounds down");
console.log("Math.ceil():", Math.ceil(num), "- rounds up");

let random = Math.floor(Math.random() * 10 + 1);
console.log("Random integer 1-10:", random);

console.log("------------------------------------------------------------------");
console.log("PART 4: Array Methods");

let arr = [5, 2, 8, 1, 9];

arr.push(10);
console.log("push(10):", arr);

let popped = arr.pop();
console.log("pop():", arr, "- removed element:", popped);

let shifted = arr.shift();
console.log("shift():", arr, "- removed element:", shifted);

arr.unshift(7);
console.log("unshift(7):", arr);

console.log("length:", arr.length);
console.log("indexOf(8):", arr.indexOf(8));
console.log("includes(9):", arr.includes(9));

console.log("sort():", arr.sort((a, b) => a - b));
console.log("reverse():", arr.reverse());
console.log("join(' '):", arr.join(" "));

console.log("------------------------------------------------------------------");
console.log("PART 5: Loops");

console.log("FOR loop 1-10:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

console.log("WHILE loop (even 0-20):");
let n = 0;
while (n <= 20) {
  console.log(n);
  n += 2;
}

console.log("DO...WHILE countdown 5-1:");
let count = 5;
do {
  console.log(count);
  count--;
} while (count >= 1);

console.log("FOR...OF with array [10,20,30]:");
let numbers = [10, 20, 30];
for (let value of numbers) {
  console.log(value);
}

console.log("FOR...IN with object:");
let user = { name: "Yuliia", age: 18, city: "Kyiv" };
for (let key in user) {
  console.log(key + ":", user[key]);
}

console.log("------------------------------------------------------------------");
console.log("PART 6: Conditionals");

let number = -5;
if (number > 0) {
  console.log(number, "is positive");
} else if (number < 0) {
  console.log(number, "is negative");
} else {
  console.log(number, "is zero");
}

let Numder = 7;
if (Numder % 2 === 0) {
  console.log(Numder, "is even");
} else {
  console.log(Numder, "is odd");
}

let point = 82;
if (point >= 90) {
  console.log("Grade: A");
} else if (point >= 80) {
  console.log("Grade: B");
} else if (point >= 70) {
  console.log("Grade: C");
} else if (point >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}

let isLoggedIn = true;
let role = "admin";
if (isLoggedIn) {
  console.log("User is logged in");
  if (role === "admin") {
    console.log("Access: Admin Panel");
  } else {
    console.log("Access: Regular User");
  }
} else {
  console.log("User is NOT logged in");
}

let age = 18;
let message = age >= 18 ? "Adult" : "Minor";
console.log("Ternary result:", message);
