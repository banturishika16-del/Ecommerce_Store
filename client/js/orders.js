checkLogin();

const API_URL = "http://localhost:5000/api";

const user = getLoggedInUser();

async function loadOrders() {

    try {

        const response = await fetch(`${API_URL}/orders/${user.id}`);

        const orders = await response.json();

        const container = document.getElementById("ordersContainer");

        container.innerHTML = "";

        if (orders.length === 0) {

            container.innerHTML = "<h2>No Orders Found 📦</h2>";

            return;

        }

        orders.forEach(order => {

            container.innerHTML += `

                <div class="card">

                    <div class="product-info">

                        <h3>Order #${order.id}</h3>

                        <p><strong>Total :</strong> ₹${order.total_amount}</p>

                        <p><strong>Date :</strong> ${new Date(order.order_date).toLocaleString()}</p>

                    </div>

                </div>

            `;

        });

    }

    catch (error) {

        console.log(error);

        showToast("Failed to load orders!", "error");

    }

}

loadOrders();