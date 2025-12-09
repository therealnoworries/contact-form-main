// get the value of the first name input

// const firstName = document.querySelector("#first-name").value

document.querySelector("#contact-form").addEventListener("submit", submitForm)

function submitForm(e) {
e.preventDefault()


let firstName = document.querySelector("#first-name").value;
let lastName = document.querySelector("#last-name").value;
let email = document.querySelector("#email").value;
let queryType = document.querySelector(".query-type").value;
let message = document.querySelector("#message").value;
let consent = document.querySelector("#consent").value;


let successMessage = document.querySelector("#success-popup")

successMessage.classList.add("sent")

document.querySelector("#contact-form").reset()



console.log(firstName, lastName, email, queryType, message, consent)


// let firstName = e.target["first-name"].value

// let lastName = e.target["last-name"].value

// let email = e.target.email.value

// let queryType = e.target["query-type"].value

// let message = e.target.message.value

// let consent = e.target.consent.value

// let successMessage = document.querySelector("#success-popup")

// successMessage.classList.add("sent")

// document.querySelector("#contact-form").reset()



}