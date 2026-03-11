let x = Number(prompt("enter value of x"));
let y = Number(prompt("enter value of y"));

if (x > y) {
  alert("Hello World");
  console.log("Hello World");
  document.getElementById("result").innerHTML = "Hello World";
} else {
  alert("Goodbye");
  console.log("Goodbye");
  document.getElementById("result").innerHTML = "Goodbye";
}
