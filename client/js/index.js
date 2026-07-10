checkLogin();

const API_URL = "http://localhost:5000/api";

const user = getLoggedInUser();

async function loadDashboard() {

    try {

        // Products
        const products = await fetch(`${API_URL}/products`);
        const productData = await products.json();

        document.getElementById("productCount").innerText =
            productData.length;

        // Cart
        const cart = await fetch(`${API_URL}/cart/${user.id}`);
        const cartData = await cart.json();

        document.getElementById("cartCount").innerText =
            cartData.length;

        // Orders
        const orders = await fetch(`${API_URL}/orders/${user.id}`);
        const orderData = await orders.json();

        document.getElementById("orderCount").innerText =
            orderData.length;

    }

    catch (error) {

        console.log(error);

    }

}

loadDashboard();