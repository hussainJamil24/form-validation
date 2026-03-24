/*
    -show succes message
    -show error message

    -form submit
        -username validation
        -email validation
        -phone validation
        -message validation
*/

const form = document.getElementById("contact-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const message = document.getElementById("message");

// error message
function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = "form-control error";

    const span = formControl.querySelector("span");
    span.innerText = message;
}

// success message
function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = "form-control";
}

// sumbit form
form.addEventListener("submit", function(e) {

    let isValid = true;
    // verify username input
    if(username.value.trim() === "") {
        showError(username, "Username is required.");
    }  else {
        showSuccess(username);
    }

    // verify email input
    if (email.value.trim() === "") {
        showError(email, "Email is required.");
        isValid = false;
    } else {
        showSuccess(email);
    }

    // verify phone input
    if (phone.value.trim() === "" ) {
        showError(phone, "Phone is required.");
        isValid = false;
    } else if (phone.value.trim().length < 8 || phone.value.trim().length > 15) {
        showError(phone, "Enter a valid number.");
        isValid = false;
    }else {
        showSuccess(phone);
    }
    
    // verify message input
    if (message.value.trim() === "") {
        showError(message, "Message is required.");
        isValid = false;
    } else {
        showSuccess(message);
    }

    if(!isValid) {
        e.preventDefault();
    }

});