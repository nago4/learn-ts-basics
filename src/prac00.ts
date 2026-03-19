export{};
function greetAndCalculate(name:string, a:number,b:number):string{
    const sum: number = a + b;
    return `Hello,${name}! The sum of ${a}and ${b} is ${sum}.`;
}
const userName: string = "Alice";
const num1: number = 5;
const num2: number = 10;
const result: string = greetAndCalculate(userName, num1, num2);
console.log(result);