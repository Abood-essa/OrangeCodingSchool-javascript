let oper = prompt("Enter the Operation u want (+, -, *, /, %)");
let num1 = Number(prompt("enter the first number"));
let num2 = Number(prompt("enter the secound number"));
let text;
switch (oper) {
  case "+":
    console.log(num1 + num2);
    text = `${num1} + ${num2} = ${num1 + num2} `;
    break;
  case "-":
    console.log(num1 - num2);
    text = `${num1} - ${num2} = ${num1 - num2} `;
    break;
  case "*":
    console.log(num1 * num2);
    text = `${num1} * ${num2} = ${num1 * num2} `;
    break;
  case "/":
    console.log(num1 / num2);
    text = `${num1} / ${num2} = ${num1 / num2} `;
    break;
  case "%":
    console.log(num1 % num2);
    text = `${num1} % ${num2} = ${num1 % num2} `;
    break;
}
document.getElementById("result").innerHTML = text;
