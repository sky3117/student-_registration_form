const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");

form.addEventListener("submit", function (e) {
        e.preventDefault();
        let isValid = true;
        const namePattern = /^[A-Za-z\s]{9,50}$/;
        if (!namePattern.test(nameInput.value)) {
                showError(nameInput);
                isValid = false;
        } else {
                clearError(nameInput);
        }
        if (!emailInput.checkValidity()) {
                showError(emailInput);
                isValid = false;
        } else {
                clearError(emailInput);
        }
        const age = Number(ageInput.value);
        if (age < 16 || age > 30) {
                showError(ageInput);
                isValid = false;
        } else {
                clearError(ageInput);
        }

        if (isValid) {
                alert("Registration Successful!");
                form.reset();
        }
});

function showError(input) {
        const error = input.nextElementSibling;
        error.style.display = "block";
        input.style.borderColor = "red";
}

function clearError(input) {
        const error = input.nextElementSibling;
        error.style.display = "none";
        input.style.borderColor = "green";
}