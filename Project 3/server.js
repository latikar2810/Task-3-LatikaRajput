const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(express.json());

// Connect to Database
const db = new sqlite3.Database("users.db", (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log("Connected to SQLite Database");
    }
});

// Create Table
db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
    )
`);

// Home Route
app.get("/", (req, res) => {
    res.send("Database Integration Project");
});

// CREATE User
app.post("/users", (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    db.run(
        "INSERT INTO users(name) VALUES(?)",
        [name],
        function(err) {
            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "User Added",
                id: this.lastID
            });
        }
    );
});

// READ Users
app.get("/users", (req, res) => {
    db.all("SELECT * FROM users", [], (err, rows) => {
        if (err) {
            return res.status(500).json(err.message);
        }

        res.json(rows);
    });
});

// UPDATE User
app.put("/users/:id", (req, res) => {
    const { name } = req.body;

    db.run(
        "UPDATE users SET name=? WHERE id=?",
        [name, req.params.id],
        function(err) {
            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "User Updated"
            });
        }
    );
});

// DELETE User
app.delete("/users/:id", (req, res) => {
    db.run(
        "DELETE FROM users WHERE id=?",
        [req.params.id],
        function(err) {
            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "User Deleted"
            });
        }
    );
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});