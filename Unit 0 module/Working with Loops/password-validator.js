const readline = require("readline-sync");
let password;
do {
  password = readline.question("Enter a password: ");
} while (
  password.length < 8 ||
  !/[A-Z]/.test(password) ||
  !/\d/.test(password)
);
console.log("Password is valid. You may proceed!");