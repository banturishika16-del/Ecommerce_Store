checkLogin();

const API_URL = "http://localhost:5000/api";
const user = getLoggedInUser();

async function loadCart() {

    try {

        const response = await fetch(`${API_URL}/cart/${user.id}`);

        const cartItems = await response.json();

        const cartContainer = document.getElementById("cartItems");
        const totalElement = document.getElementById("totalAmount");

        cartContainer.innerHTML = "";

        let total = 0;

        if (cartItems.length === 0) {

            cartContainer.innerHTML = "<h2>Your Cart is Empty</h2>";
            totalElement.innerHTML = "";

            if (typeof updateCartCount === "function") {
                updateCartCount();
            }

            return;

        }

        cartItems.forEach(item => {

            total += item.price * item.quantity;

            cartContainer.innerHTML += `

                <div class="card">

                    <img src="images/${item.image}" alt="${item.name}">

                    <div class="product-info">

                        <h3>${item.name}</h3>

                        <p class="price">₹${item.price}</p>

                        <p><strong>Quantity</strong></p>

                        <div class="quantity-box">

                            <button class="qty-btn"
                                onclick="updateQuantity(${item.cart_id}, ${item.quantity - 1})">
                                -
                            </button>

                            <span class="qty-number">${item.quantity}</span>

                            <button class="qty-btn"
                                onclick="updateQuantity(${item.cart_id}, ${item.quantity + 1})">
                                +
                            </button>

                        </div>

                        <button onclick="removeItem(${item.cart_id})">
                            Remove
                        </button>

                    </div>

                </div>

            `;

        });

        totalElement.innerHTML = `Total Amount : ₹${total.toFixed(2)}`;

        if (typeof updateCartCount === "function") {
            updateCartCount();
        }

    }

    catch (error) {

        console.log(error);

    }

}

async function updateQuantity(cartId, quantity) {

    if (quantity <= 0) {

        removeItem(cartId);

        return;

    }

    try {

        await fetch(`${API_URL}/cart/${cartId}`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                quantity: quantity

            })

        });

        loadCart();

        if (typeof updateCartCount === "function") {
            updateCartCount();
        }

    }

    catch (error) {

        console.log(error);

    }

}

async function removeItem(cartId) {

    try {

        await fetch(`${API_URL}/cart/${cartId}`, {

            method: "DELETE"

        });

        loadCart();

        if (typeof updateCartCount === "function") {
            updateCartCount();
        }

        showToast("Item Removed Successfully");

    }

    catch (error) {

        console.log(error);

    }

}

async function placeOrder() {

    try {

        const response = await fetch(`${API_URL}/cart/${user.id}`);

        const cartItems = await response.json();

        if (cartItems.length === 0) {

            showToast("Your cart is empty!", "error");

            return;

        }

        let total = 0;

        cartItems.forEach(item => {

            total += item.price * item.quantity;

        });

        const orderResponse = await fetch(`${API_URL}/orders`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                user_id: user.id,

                total_amount: total

            })

        });

        const data = await orderResponse.json();

        showToast(data.message);

        if (typeof updateCartCount === "function") {
            updateCartCount();
        }

        window.location.href = "orders.html";

    }

    catch (error) {

        console.log(error);

        showToast("Failed to place order!", "error");

    }

}

loadCart();