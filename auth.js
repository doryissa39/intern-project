const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const router = express.Router();


// ======================================================
// REGISTER
// ======================================================

router.post('/register', (req, res) => {

    const { name, email, password } = req.body;

    // Check required information
    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'Name, email and password are required'
        });
    }

    // Check if email already exists
    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [email], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        // Email already exists
        if (results.length > 0) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        // Hash password
        bcrypt.hash(password, 10, (err, hashedPassword) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            // Insert new user
            const insertSql = `
                INSERT INTO users (name, email, password)
                VALUES (?, ?, ?)
            `;

            db.query(
                insertSql,
                [name, email, hashedPassword],
                (err, result) => {

                    if (err) {
                        return res.status(500).json({
                            error: err.message
                        });
                    }

                    res.status(201).json({
                        message: 'User registered successfully',
                        user_id: result.insertId
                    });
                }
            );
        });
    });
});


// ======================================================
// LOGIN
// ======================================================

router.post('/login', (req, res) => {

    // Get email and password from the user
    const { email, password } = req.body;

    // Check required information
    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    // Find user by email
    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [email], (err, results) => {

        // Database error
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        // User does not exist
        if (results.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Get the user from the result
        const user = results[0];

        // Compare entered password with hashed password
        bcrypt.compare(password, user.password, (err, match) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            // Password is wrong
            if (!match) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            // Create JWT token
            const token = jwt.sign(
                {
                    id: user.id,
                    email: user.email
                },
                'my_secret_key',
                {
                    expiresIn: '1h'
                }
            );

            // Login successful
            res.json({
                message: 'Login successful',
                token: token
            });
        });
    });
});


// ======================================================
// EXPORT ROUTER
// ======================================================

module.exports = router;