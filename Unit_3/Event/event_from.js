
// Get the form
const form = document.getElementById("studentForm");

// Get input fields
const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const course = document.getElementById("course");
const terms = document.getElementById("terms");


// When the form is submitted
form.addEventListener("submit", function(event) {

    // Stop the form from submitting automatically
    event.preventDefault();

    // Remove previous error messages
    clearErrors();

    let valid = true;


    // Name validation
    const nameValue = name.value.trim();

    if (nameValue === "") {
        showError("nameError", "Name is required.");
        valid = false;
    }
    else if (nameValue.length < 3) {
        showError("nameError", "Name must contain at least 3 characters.");
        valid = false;
    }


    // Email validation
    const emailValue = email.value.trim();
    //regExp is a sequence of characters that specifies a match pattern in text.

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        showError("emailError", "Email is required.");
        valid = false;
    }
    else if (!emailPattern.test(emailValue)) {
        showError("emailError", "Enter a valid email address.");
        valid = false;
    }


    // Phone number validation
    const phoneValue = phone.value.trim();

    const phonePattern = /^[0-9]{10}$/;

    if (phoneValue === "") {
        showError("phoneError", "Phone number is required.");
        valid = false;
    }
    else if (!phonePattern.test(phoneValue)) {
        showError(
            "phoneError",
            "Phone number must contain exactly 10 digits."
        );

        valid = false;
    }


    // Password validation
    const passwordValue = password.value;

    if (passwordValue === "") {
        showError("passwordError", "Password is required.");
        valid = false;
    }
    else if (passwordValue.length < 6) {
        showError(
            "passwordError",
            "Password must contain at least 6 characters."
        );

        valid = false;
    }


    // Confirm password validation
    const confirmValue = confirmPassword.value;

    if (confirmValue === "") {
        showError(
            "confirmPasswordError",
            "Please confirm your password."
        );

        valid = false;
    }
    else if (passwordValue !== confirmValue) {
        showError(
            "confirmPasswordError",
            "Passwords do not match."
        );

        valid = false;
    }


    // Gender validation
    const gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        showError(
            "genderError",
            "Please select your gender."
        );

        valid = false;
    }


    // Course validation
    if (course.value === "") {
        showError(
            "courseError",
            "Please select a course."
        );

        valid = false;
    }


    // Terms and conditions validation
    if (!terms.checked) {
        showError(
            "termsError",
            "You must accept the terms and conditions."
        );

        valid = false;
    }


    // Final result
    if (valid) {

        document.getElementById("successMessage").textContent =
            "Registration successful!";

        // Clear the form
        form.reset();
    }

});


// Function to show error message
function showError(id, message) {

    document.getElementById(id).textContent = message;

}


// Function to clear all errors
function clearErrors() {

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmPasswordError").textContent = "";
    document.getElementById("genderError").textContent = "";
    document.getElementById("courseError").textContent = "";
    document.getElementById("termsError").textContent = "";
    document.getElementById("successMessage").textContent = "";

}