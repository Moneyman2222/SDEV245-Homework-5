//10.

// if (inputPassword.equals(user.getPassword())) { 
       // Login success
// }

// The main issue is that the code stores and compares passwords in plaintext,
// By using .equals() the code directly compares the user's input with the stored password that used plaintext in the database or user object  

const bcrypt = require('bcrypt');
const saltRounds = 12;
const hashedPassword = await bcrypt.hash(plainTextPassword, saltRounds);

const isValid = await bcrypt.compare(inputPassword, UserActivation.getPasswordHash());
if (isValid){
    // Login success
}