const db = require("../config/db");

const addToCart = (req, res) => {

    const { user_id, product_id, quantity } = req.body;

    const sql = `
        INSERT INTO cart(user_id, product_id, quantity)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [user_id, product_id, quantity], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.status(201).json({
            message: "Product Added To Cart Successfully!"
        });

    });

};
const getCart = (req, res) => {

    const { userId } = req.params;

    const sql = `
        SELECT
            cart.id AS cart_id,
            products.id AS product_id,
            products.name,
            products.price,
            products.image,
            cart.quantity
        FROM cart
        INNER JOIN products
            ON cart.product_id = products.id
        WHERE cart.user_id = ?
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
const updateCart = (req, res) => {

    const { id } = req.params;
    const { quantity } = req.body;

    const sql = "UPDATE cart SET quantity = ? WHERE id = ?";

    db.query(sql, [quantity, id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Cart Updated Successfully!"
        });

    });

};
const removeFromCart = (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM cart WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Product Removed From Cart Successfully!"
        });

    });

};
module.exports = {
    addToCart,
    getCart,
    updateCart,
    removeFromCart
};