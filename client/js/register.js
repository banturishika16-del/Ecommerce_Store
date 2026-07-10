const API_URL = "http://localhost:5000/api";

const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const user = {

        full_name: document.getElementById("full_name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value

    };

    try {

        const response = await fetch(`${API_URL}/users/register`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(user)

        });

        const data = await response.json();

        if (response.ok) {

            showToast(data.message);

            setTimeout(() => {

                window.location.href = "login.html";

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