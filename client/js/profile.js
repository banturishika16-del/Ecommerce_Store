checkLogin();

const API_URL = "http://localhost:5000/api";

const user = getLoggedInUser();

async function loadProfile() {

    try {

        const response = await fetch(`${API_URL}/users/${user.id}`);

        const data = await response.json();

        document.getElementById("name").innerText = data.full_name;

        document.getElementById("email").innerText = data.email;

        document.getElementById("phone").innerText = data.phone;

        document.getElementById("address").innerText = data.address;

    }

    catch (error) {

        console.log(error);

    }

}

loadProfile();