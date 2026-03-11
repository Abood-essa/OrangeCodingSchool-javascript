let age = Number(prompt("Enter Your age"));
let state;

if (age < 13) state = "Child";
else if (age >= 13 && age <= 19) state = "Teenager";
else if (age >= 20 && age <= 59) state = "Adult";
else state = "Senior";

alert(`You are ${state}`);
console.log(`You are ${state}`);
