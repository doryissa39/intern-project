
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const mysql = require("mysql2");

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

   ssl: {
    minVersion: "TLSv1.2",
    rejectUnauthorized: false
},

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 20000
});

db.getConnection((err, connection) => {
    if (err) {
        console.log("Database connection failed:", err.message);
        return;
    }

    console.log("MySQL connected!");
    connection.release();
});

module.exports = db;
