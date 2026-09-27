const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Dory2026@',
    database: 'internship_db'
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
        return;
    }

    console.log('MySQL connected!');
});

module.exports = db;