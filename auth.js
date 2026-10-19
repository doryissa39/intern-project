require("dotenv").config();

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const router = express.Router();


// ======================================================
// JWT SECRET
// ======================================================

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is missing from .env');
}


// ======================================================
// REGISTER
// ======================================================

router.post('/register', (req, res) => {

    const { name, email, password } = req.body;

    // Check required information
    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || !password
    ) {
        return res.status(400).json({
            message: 'Name, email and password are required'
        });
    }

    // Check if email already exists
    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [email.trim()], (err, results) => {

        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({
                message: 'Database operation failed'
            });
        }

        if (results.length > 0) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        // Hash password
        bcrypt.hash(password, 10, (err, hashedPassword) => {

            if (err) {
                console.error('Password hashing error:', err);
                return res.status(500).json({
                    message: 'Registration failed'
                });
            }

            // Insert new user
            const insertSql = `
                INSERT INTO users (name, email, password)
                VALUES (?, ?, ?)
            `;

            db.query(
                insertSql,
                [name.trim(), email.trim(), hashedPassword],
                (err, result) => {

                    if (err) {
                        console.error('Database error:', err);
                        return res.status(500).json({
                            message: 'Registration failed'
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

    const { email, password } = req.body;

    // Check required information
    if (
        typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || !password
    ) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    // Find user by email
    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [email.trim()], (err, results) => {

        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({
                message: 'Database operation failed'
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const user = results[0];

        // Compare passwords
        bcrypt.compare(password, user.password, (err, match) => {

            if (err) {
                console.error('Password comparison error:', err);
                return res.status(500).json({
                    message: 'Login failed'
                });
            }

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
                JWT_SECRET,
                {
                    expiresIn: '1h'
                }
            );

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