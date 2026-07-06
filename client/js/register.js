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

        const response = await fetch("http://localhost:5000/api/users/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)

        });

        const data = await response.json();

        alert(data.message);

        if(response.ok){
            window.location.href = "login.html";
        }

    } catch(error){

        alert("Server Error!");

        console.log(error);

    }

});