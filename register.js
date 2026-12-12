// SplitSphere Registration Module

document.addEventListener("DOMContentLoaded", function () {

    console.log("SplitSphere registration module loaded");

    // Get registration form
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Get form values
            const name = document.getElementById("registerName").value.trim();

            const email = document.getElementById("registerEmail").value.trim().toLowerCase();

            const password = document.getElementById("registerPassword").value;

            const confirmPassword = document.getElementById("confirmPassword").value;

            // Validate empty fields
            if (!name || !email || !password || !confirmPassword) {

                alert("Please fill in all fields.");
                return;

            }

            // Validate password length
            if (password.length < 6) {

                alert("Password must contain at least 6 characters.");
                return;

            }

            // Confirm password
            if (password !== confirmPassword) {

                alert("Passwords do not match.");
                return;

            }

            // Retrieve existing users
            let users = [];

            try {
                users = JSON.parse(
                    localStorage.getItem("splitSphereUsers") || "[]"
                );

                if (!Array.isArray(users)) {
                    users = [];
                }

            } catch (error) {
                console.error("Unable to retrieve users:", error);
                alert("Unable to access registered accounts.");
                return;
            }

            // Check for existing email
            const existingUser = users.find(function (user) {

                return user.email === email;

            });

            if (existingUser) {

                alert("An account with this email already exists.");
                return;

            }

            // Create new user
            const newUser = {
                name: name,
                email: email,
                password: password
            };

            // Store user details
            users.push(newUser);

            localStorage.setItem(
                "splitSphereUsers",
                JSON.stringify(users)
            );

            // Registration successful
            alert("Registration successful! Please login.");

            // Redirect to login page
            window.location.href = "login.html";

        });

    }

});