// Question 2: Searching in a string

const email = "keza.divine@sos.rw";

// Check if the email contains @
console.log(email.includes("@"));

// Find the position of @
console.log(email.indexOf("@"));

// Check if the email starts with keza
console.log(email.startsWith("keza"));

// Check if the email ends with .rw
console.log(email.endsWith(".rw"));

// Get the username before @
let position = email.indexOf("@");
let username = email.slice(0, position);

// Display the username
console.log(username);