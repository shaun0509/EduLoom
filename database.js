const sqlite3 = require('sqlite3').verbose();

// Create or open database
const db = new sqlite3.Database('eduloom.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Database created successfully.');

        // Create users table
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                fullname TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )
        `, (err) => {
            if (err) console.log(err.message);
            else console.log("Users table created.");
        });
    }
});

module.exports = db;
