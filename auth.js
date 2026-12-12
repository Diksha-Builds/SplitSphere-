
// SplitSphere Authentication Module

document.addEventListener("DOMContentLoaded", function () {

    console.log("SplitSphere authentication module loaded");

});
// Login form elements

const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const rememberMe = document.getElementById("rememberMe");
// Handle login form submission

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = loginEmail.value.trim().toLowerCase();
const password = loginPassword.value;

console.log("Entered email:", email);

    });

}
// Validate login fields

if (email === "" || password === "") {

    alert("Please enter both email and password.");

    return;

}
// Retrieve registered demo accounts

const users = JSON.parse(
    localStorage.getItem("splitSphereUsers") || "[]"
);
// Verify login credentials

const currentUser = users.find(function (user) {

    return user.email === email &&
           user.password === password;

});

if (!currentUser) {

    alert("Invalid email or password.");

    return;

}
// Save current demo session

localStorage.setItem(
    "splitSphereCurrentUser",
    JSON.stringify({
        name: currentUser.name,
        email: currentUser.email
    })
);

if (rememberMe && rememberMe.checked) {

    sessionStorage.setItem("splitSphereRemembered", "true");

}
// Redirect to dashboard after successful login

alert("Login successful! Welcome to SplitSphere.");

window.location.href = "index.html";