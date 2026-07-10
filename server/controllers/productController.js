const db = require("../config/db");

const addProduct = (req, res) => {

    const { name, description, price, stock, image } = req.body;

    const sql = `
        INSERT INTO products(name, description, price, stock, image)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, description, price, stock, image],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.status(201).json({
                message: "Product Added Successfully!"
            });

        }
    );

};


const getAllProducts = (req, res) => {

    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.status(200).json(result);

    });

};
const getProductById = (req, res) => {

    const { id } = req.params;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(result[0]);

    });

};

const updateProduct = (req, res) => {

    const { id } = req.params;
    const { name, description, price, stock, image } = req.body;

    const sql = `
        UPDATE products
        SET name=?, description=?, price=?, stock=?, image=?
        WHERE id=?
    `;

    db.query(
        sql,
        [name, description, price, stock, image, id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.status(200).json({
                message: "Product Updated Successfully!"
            });

        }
    );
};
const deleteProduct = (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product Deleted Successfully!"
        });

    });

};
module.exports = {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};