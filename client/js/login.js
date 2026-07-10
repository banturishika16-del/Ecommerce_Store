const API_URL = "http://localhost:5000/api";

document
    .getElementById("loginForm")
    .addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {

            const response = await fetch(`${API_URL}/users/login`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    email,
                    password,
                }),

            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("token", data.token);

                showToast("Login Successful!");

                setTimeout(() => {

                    window.location.href = "products.html";

                }, 1000);

            }

            else {

                showToast(data.message, "error");

            }

        }

        catch (error) {

            console.log(error);

            showToast("Server Error", "error");

        }

    });