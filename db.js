
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const mysql = require("mysql2");

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    // Aiven requires SSL
    ...(process.env.DB_SSL === "true"
        ? { ssl: { minVersion: "TLSv1.2" } }
        : {})
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
        return;
    }

    console.log("MySQL connected!");
});

module.exports = db;
