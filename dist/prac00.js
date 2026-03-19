"use strict";
function greetAndCalculate(name, a, b) {
    const sum = a + b;
    return `Hello,${name}! The sum of ${a}and ${b} is ${sum}.`;
}
const userName = "Alice";
const num1 = 5;
const num2 = 10;
const result = greetAndCalculate(userName, num1, num2);
console.log(result);
