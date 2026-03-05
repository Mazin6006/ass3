function validateForm() {

let isValid = true;

// Get values
let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();
let mobile = document.getElementById("mobile").value.trim();

// Clear previous errors
document.getElementById("nameError").innerText = "";
document.getElementById("emailError").innerText = "";
document.getElementById("passwordError").innerText = "";
document.getElementById("mobileError").innerText = "";

// Name validation
if (name === "") {
    document.getElementById("nameError").innerText = "Name cannot be empty";
    isValid = false;
}

// Email validation (basic format check)
if (email === "" || !email.includes("@")) {
    document.getElementById("emailError").innerText = "Enter a valid email";
    isValid = false;
}

// Password validation
if (password.length < 6) {
    document.getElementById("passwordError").innerText = "Minimum 6 characters required";
    isValid = false;
}

// Mobile validation
if (isNaN(mobile) || mobile.length !== 10) {
    document.getElementById("mobileError").innerText = "Enter valid 10-digit number";
    isValid = false;
}

if (isValid) {
    alert("🎉 Registration Successful!");
}

return isValid;

}