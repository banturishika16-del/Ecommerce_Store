const db = require("../config/db");

const placeOrder = (req, res) => {

    const { user_id, total_amount } = req.body;

    const sql = `
        INSERT INTO orders(user_id, total_amount)
        VALUES (?, ?)
    `;

    db.query(sql, [user_id, total_amount], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.status(201).json({
            message: "Order Placed Successfully!",
            order_id: result.insertId
        });

    });

};

module.exports = {
    placeOrder
};