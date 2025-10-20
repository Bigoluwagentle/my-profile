const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("success");
const sucessContainer = document.querySelector("#sucessContainer");

form.onsubmit = function (e) {
    e.preventDefault();
    let valid = true;
    successMsg.textContent = "";

    document.querySelectorAll(".error").forEach(err => err.textContent = "");

    if (nameInput.value.trim() === "") {
        nameInput.nextElementSibling.textContent = "Full name is required.";
        valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
        emailInput.nextElementSibling.textContent = "Email is required.";
        valid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        emailInput.nextElementSibling.textContent = "Please enter a valid email (e.g., name@example.com).";
        valid = false;
    }

    if (subjectInput.value.trim() === "") {
        subjectInput.nextElementSibling.textContent = "Subject is required.";
        valid = false;
    }

    if (messageInput.value.trim() === "") {
        messageInput.nextElementSibling.textContent = "Message is required.";
        valid = false;
    } else if (messageInput.value.trim().length < 10) {
        messageInput.nextElementSibling.textContent = "Message must be at least 10 characters long.";
        valid = false;
    }

    if (valid) {
        sucessContainer.style.display = "flex";
        successMsg.textContent = "Thank you! Your message has been sent successfully.";
        form.reset();

    }
};

document.querySelector("#back").onclick = function(){
    sucessContainer.style.display = "none";
}