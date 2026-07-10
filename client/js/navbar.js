const NAVBAR_API_URL = "http://localhost:5000/api";

async function updateCartCount() {

    const user = getLoggedInUser();

    if (!user) return;

    try {

        const response = await fetch(`${NAVBAR_API_URL}/cart/${user.id}`);

        const cart = await response.json();

        let count = 0;

        cart.forEach(item => {

            count += item.quantity;

        });

        const cartLink = document.getElementById("cartLink");

        if (cartLink) {

            cartLink.innerHTML = `🛒 Cart (${count})`;

        }

    }

    catch (error) {

        console.log(error);

    }

}

updateCartCount();