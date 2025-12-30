const express = require('express');
const bodyParser = require('body-parser');
const db = require('./database');
const app = express();

app.use(express.static(__dirname));
app.use(bodyParser.json());

// SIGNUP ROUTE
app.post('/signup', (req, res) => {
    const { fullname, email, password } = req.body;

    db.run(
        `INSERT INTO users(fullname, email, password) VALUES(?,?,?)`,
        [fullname, email, password],
        function (err) {
            if (err) {
                return res.json({ success: false, message: "Email already exists" });
            }
            res.json({ success: true });
        }
    );
});

// LOGIN ROUTE
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.get(
        `SELECT * FROM users WHERE email=? AND password=?`,
        [email, password],
        (err, row) => {
            if (err) return res.json({ success: false });
            if (!row) return res.json({ success: false, message: "Invalid credentials" });

            res.json({ success: true });
        }
    );
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
