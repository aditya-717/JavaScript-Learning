let email1 = "aditya@gmail.com";
let password1 = "1234567";

let email = "aditya@gmail.com";
let password = "123456";

if(email === "" && password === ""){
  console.log("Enter essential fields");
}
else if(password.length < 6){
  console.log("Password must be at least 6 characters long");
}
else if(email === email1 && password === password1){
  console.log("Login successful");
}
else{
  console.log("Invalid Credentials");
}