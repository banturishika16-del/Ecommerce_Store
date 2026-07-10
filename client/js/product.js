checkLogin();

const API_URL = "http://localhost:5000/api";

const user = getLoggedInUser();

const productId = new URLSearchParams(window.location.search).get("id");

async function loadProduct() {

    try {

        const response = await fetch(`${API_URL}/products/${productId}`);

        const product = await response.json();

        const container = document.getElementById("productDetails");

        container.innerHTML = `

        <div class="product-details-card">

            <div class="product-image">

                <img src="images/${product.image}" alt="${product.name}">

            </div>

            <div class="product-content">

                <h1>${product.name}</h1>

                <p class="product-description">

                    ${product.description}

                </p>

                <span class="category-badge">

                    ${product.category}

                </span>

                <h2 class="price">

                    ₹${product.price}

                </h2>

                <p>

                    ${
                        product.stock > 0
                        ? "🟢 <strong>In Stock</strong>"
                        : "🔴 <strong>Out of Stock</strong>"
                    }

                </p>

                <button onclick="addToCart(${product.id})">

                    Add To Cart

                </button>

            </div>

        </div>

        `;

    }

    catch (error) {

        console.log(error);

        showToast("Product not found", "error");

    }

}

async function addToCart(productId) {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(`${API_URL}/cart`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "Authorization": `Bearer ${token}`

            },

            body: JSON.stringify({

                user_id: user.id,

                product_id: productId,

                quantity: 1

            })

        });

        const data = await response.json();

        showToast(data.message);

    }

    catch (error) {

        console.log(error);

        showToast("Server Error", "error");

    }

}

loadProduct();