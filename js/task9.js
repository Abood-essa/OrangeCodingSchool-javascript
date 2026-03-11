let username = prompt("Enter your username ");
let password = prompt("Enter your password");
let msg;

if (username == "admin" && password == "1234") msg = "Login Successful";
else msg = "Invalid Username or Password";

alert(msg);
console.log(msg);
