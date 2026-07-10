const db = require("../config/db");

// ================= PLACE ORDER =================

const placeOrder = (req, res) => {

    const { user_id, total_amount } = req.body;

    // Step 1: Create Order
    const orderSql = `
        INSERT INTO orders(user_id, total_amount)
        VALUES (?, ?)
    `;

    db.query(orderSql, [user_id, total_amount], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        const orderId = result.insertId;

        // Step 2: Get Cart Items
        const cartSql = `
            SELECT *
            FROM cart
            INNER JOIN products
            ON cart.product_id = products.id
            WHERE cart.user_id = ?
        `;

        db.query(cartSql, [user_id], (err, cartItems) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            if (cartItems.length === 0) {

                return res.status(400).json({
                    message: "Cart is Empty"
                });

            }

            // Step 3: Insert into order_items
            let completed = 0;

            cartItems.forEach(item => {

                const itemSql = `
                    INSERT INTO order_items(order_id, product_id, quantity, price)
                    VALUES (?, ?, ?, ?)
                `;

                db.query(
                    itemSql,
                    [
                        orderId,
                        item.product_id,
                        item.quantity,
                        item.price
                    ],
                    (err) => {

                        if (err) {
                            return res.status(500).json({
                                message: err.message
                            });
                        }

                        completed++;

                        if (completed === cartItems.length) {

                            // Step 4: Clear Cart
                            db.query(
                                "DELETE FROM cart WHERE user_id = ?",
                                [user_id],
                                (err) => {

                                    if (err) {
                                        return res.status(500).json({
                                            message: err.message
                                        });
                                    }

                                    res.status(201).json({

                                        message: "Order Placed Successfully!"

                                    });

                                }
                            );

                        }

                    }

                );

            });

        });

    });

};

// ================= GET ORDERS =================

const getOrders = (req, res) => {

    const { userId } = req.params;

    const sql = `
        SELECT *
        FROM orders
        WHERE user_id = ?
        ORDER BY order_date DESC
    `;

    db.query(sql, [userId], (err, result) => {

        if (err) {

            return res.status(500).json({
                message: err.message
            });

        }

        res.status(200).json(result);

    });

};

module.exports = {
    placeOrder,
    getOrders
};