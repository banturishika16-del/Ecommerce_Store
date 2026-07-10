function getLoggedInUser() {

    const token = localStorage.getItem("token");

    if (!token) {

        return null;

    }

    try {

        const payload = JSON.parse(atob(token.split(".")[1]));

        return payload;

    }

    catch (error) {

        return null;

    }

}

function checkLogin() {

    const user = getLoggedInUser();

    if (!user) {

        alert("Please login first!");

        window.location.href = "login.html";

    }

}

function logout() {

    localStorage.removeItem("token");

    alert("Logged out successfully!");

    window.location.href = "login.html";

}