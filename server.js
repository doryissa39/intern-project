
const express = require("express");
const db = require("./db");
const authRoutes = require("./auth");

const app = express();

// ======================================================
// MIDDLEWARE
// ======================================================

// Allow Express to read JSON from Postman and React
app.use(express.json());

// Allow React (localhost:5173) to access the backend
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:5173");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

// ======================================================
// AUTHENTICATION - REGISTER AND LOGIN
// ======================================================

// Connect auth.js to the backend
// POST /api/register
// POST /api/login
app.use("/api", authRoutes);


// ======================================================
// PROJECTS - CREATE
// ======================================================

app.post("/projects", (req, res) => {

    const { name, description, user_id } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({
            message: "Project name is required"
        });
    }

    const sql = `
        INSERT INTO projects (name, description, user_id)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, description, user_id], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Project created successfully",
            project_id: result.insertId
        });
    });
});


// ======================================================
// PROJECTS - GET ALL
// ======================================================

app.get("/projects", (req, res) => {

    db.query("SELECT * FROM projects", (err, results) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});


// ======================================================
// PROJECTS - GET ONE
// ======================================================

app.get("/projects/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT * FROM projects WHERE id = ?",
        [id],
        (err, results) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Project not found"
                });
            }

            res.json(results[0]);
        }
    );
});


// ======================================================
// PROJECTS - UPDATE
// ======================================================

app.put("/projects/:id", (req, res) => {

    const id = req.params.id;
    const { name, description } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({
            message: "Project name is required"
        });
    }

    // Keep the existing user_id when updating
    const sql = `
        UPDATE projects
        SET name = ?, description = ?
        WHERE id = ?
    `;

    db.query(sql, [name, description, id], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json({
            message: "Project updated successfully"
        });
    });
});


// ======================================================
// PROJECTS - DELETE
// ======================================================

app.delete("/projects/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM projects WHERE id = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Project not found"
                });
            }

            res.json({
                message: "Project deleted successfully"
            });
        }
    );
});


// ======================================================
// TASKS - CREATE
// ======================================================

app.post("/tasks", (req, res) => {

    const { title, description, status, project_id } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const sql = `
        INSERT INTO tasks (title, description, status, project_id)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [title, description, status || "pending", project_id],
        (err, result) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "Task created successfully",
                task_id: result.insertId
            });
        }
    );
});


// ======================================================
// TASKS - GET ALL
// ======================================================

app.get("/tasks", (req, res) => {

    db.query("SELECT * FROM tasks", (err, results) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});


// ======================================================
// TASKS - GET ONE
// ======================================================

app.get("/tasks/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT * FROM tasks WHERE id = ?",
        [id],
        (err, results) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Task not found"
                });
            }

            res.json(results[0]);
        }
    );
});


// ======================================================
// TASKS - UPDATE
// ======================================================

app.put("/tasks/:id", (req, res) => {

    const id = req.params.id;
    const { title, description, status, project_id } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const sql = `
        UPDATE tasks
        SET title = ?, description = ?, status = ?, project_id = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [title, description, status, project_id, id],
        (err, result) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Task not found"
                });
            }

            res.json({
                message: "Task updated successfully"
            });
        }
    );
});


// ======================================================
// TASKS - DELETE
// ======================================================

app.delete("/tasks/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM tasks WHERE id = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Task not found"
                });
            }

            res.json({
                message: "Task deleted successfully"
            });
        }
    );
});


// ======================================================
// START SERVER
// ======================================================

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
