checkLogin();

const API_URL = "http://localhost:5000/api";

let allProducts = [];

async function loadProducts() {

    try {

        const response = await fetch(`${API_URL}/products`);

        allProducts = await response.json();

        displayProducts(allProducts);

    }

    catch (error) {

        console.log(error);

        showToast("Failed to load products!", "error");

    }

}

function displayProducts(products) {

    const productContainer = document.getElementById("products");

    productContainer.innerHTML = "";

    if (products.length === 0) {

        productContainer.innerHTML = "<h2>No Products Found</h2>";

        return;

    }

    products.forEach(product => {

        productContainer.innerHTML += `

            <div class="card">

                <a href="product.html?id=${product.id}">

                    <img src="images/${product.image}" alt="${product.name}">

                </a>

                <div class="product-info">

                    <h3>

                        <a href="product.html?id=${product.id}" class="product-link">

                            ${product.name}

                        </a>

                    </h3>

                    <p>${product.description}</p>

                    <p class="price">₹${product.price}</p>

                    <p>Stock : ${product.stock}</p>

                    <button onclick="addToCart(${product.id})">

                        Add To Cart

                    </button>

                </div>

            </div>

        `;

    });

}

function searchProducts() {

    const searchValue = document
        .getElementById("searchBox")
        .value
        .toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);

}

function sortProducts() {

    const sortValue = document.getElementById("sortProducts").value;

    let sortedProducts = [...allProducts];

    if (sortValue === "low") {

        sortedProducts.sort((a, b) => a.price - b.price);

    }

    else if (sortValue === "high") {

        sortedProducts.sort((a, b) => b.price - a.price);

    }

    displayProducts(sortedProducts);

}

function filterCategory(category) {

    if (category === "All") {

        displayProducts(allProducts);

        return;

    }

    const filteredProducts = allProducts.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);

}

async function addToCart(productId) {

    const token = localStorage.getItem("token");

    if (!token) {

        showToast("Please login first!", "error");

        return;

    }

    const user = getLoggedInUser();

    if (!user) {

        showToast("Session expired. Please login again!", "error");

        setTimeout(() => {

            window.location.href = "login.html";

        }, 1000);

        return;

    }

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

        if (response.ok) {

            showToast(data.message);
            updateCartCount();

        }

        else {

            showToast(data.message, "error");

        }

    }

    catch (error) {

        console.log(error);

        showToast("Server Error", "error");

    }

}

loadProducts();