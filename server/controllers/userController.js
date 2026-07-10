const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {

    const { full_name, email, password, phone, address } = req.body;

    try {

        // Encrypt Password
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users(full_name, email, password, phone, address)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [full_name, email, hashedPassword, phone, address],
            (err, result) => {

                if (err) {
                    return res.status(500).json({
                        message: err.message
                    });
                }

                res.status(201).json({
                    message: "User Registered Successfully!"
                });

            }
        );

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const loginUser = (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "Login Successful",
            token: token
        });

    });

};

// ================= GET USER PROFILE =================

const getUserProfile = (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT id, full_name, email, phone, address
        FROM users
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {

            return res.status(500).json({
                message: err.message
            });

        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json(result[0]);

    });

};
module.exports = {
    registerUser,
    loginUser,
    getUserProfile
};