const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = Number(document.getElementById("age").value);

    // FULL NAME
   if (nameParts.length < 2) {
    alert("Please enter your first name and last name");
    return;
}
    // EMAIL
    if (!validateEmail(email)) {
        showError("Invalid email address");
        return;
    }

    // PASSWORD
    if (!validatePassword(password)) {
        showError("Password must be at least 8 characters, include uppercase, number and special character");
        return;
    }

    // CONFIRM PASSWORD
    if (password !== confirmPassword) {
        showError("Passwords do not match");
        return;
    }

    // AGE
    if (age < 18) {
        showError("You must be 18 years or older");
        return;
    }

    showSuccess("Registration successful!");
})
//  real-time email validation
document.getElementById("email").addEventListener("input", function () {
    if (validateEmail(this.value)) {
        this.style.borderColor = "green";
    } else {
        this.style.borderColor = "red";
    }
});

function showError(msg) {
    message.textContent = msg;
    message.className = "error";
}

function showSuccess(msg) {
    message.textContent = msg;
    message.className = "success";
}

function validateEmail(email) {
    const pattern = /^\S+@\S+\.\S+$/;
    return pattern.test(email);
}

function validatePassword(password) {
    const pattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    return pattern.test(password);
}
