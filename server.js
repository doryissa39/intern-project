
require("dotenv").config();

const express = require("express");
const jwt = require("jsonwebtoken");
const db = require("./db");
const authRoutes = require("./auth");

const app = express();

// ======================================================
// MIDDLEWARE
// ======================================================

app.use(express.json());

// Allow React Admin to communicate with Express
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "https://taskflow-admin-gold.vercel.app");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

// ======================================================
// AUTHENTICATION
// ======================================================

// Public registration and login routes
app.use("/api", authRoutes);

// ======================================================
// JWT VERIFICATION
// ======================================================

function verifyToken(req, res, next) {

    const header = req.headers.authorization;

    // Check if token exists
    if (!header || !/^Bearer\s+\S+$/i.test(header)) {
        return res.status(401).json({
            message: "Authentication token required"
        });
    }

    const token = header.split(/\s+/)[1];

    try {
        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        // Continue to the requested route
        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

// Protect all routes defined below
app.use(verifyToken);

// ======================================================
// HELPER FUNCTIONS
// ======================================================

function validId(id) {
    return Number.isSafeInteger(Number(id)) && Number(id) > 0;
}

function databaseError(res, err) {
    console.error("Database error:", err);

    return res.status(500).json({
        message: "Database operation failed"
    });
}

// ======================================================
// PROJECTS - CREATE
// ======================================================

app.post("/projects", (req, res) => {

    const { name, description, user_id } = req.body;

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Project name is required"
        });
    }

    if (!validId(user_id)) {
        return res.status(400).json({
            message: "Valid user ID is required"
        });
    }

    const sql = `
        INSERT INTO projects (name, description, user_id)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [name.trim(), description || "", user_id],
        (err, result) => {

            if (err) {
                return databaseError(res, err);
            }

            res.status(201).json({
                message: "Project created successfully",
                project_id: result.insertId
            });
        }
    );
});

// ======================================================
// PROJECTS - GET ALL
// ======================================================

app.get("/projects", (req, res) => {

    db.query("SELECT * FROM projects", (err, results) => {

        if (err) {
            return databaseError(res, err);
        }

        res.json(results);
    });
});

// ======================================================
// PROJECTS - GET ONE
// ======================================================

app.get("/projects/:id", (req, res) => {

    const id = req.params.id;

    if (!validId(id)) {
        return res.status(400).json({
            message: "Invalid project ID"
        });
    }

    db.query(
        "SELECT * FROM projects WHERE id = ?",
        [id],
        (err, results) => {

            if (err) {
                return databaseError(res, err);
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

    if (!validId(id)) {
        return res.status(400).json({
            message: "Invalid project ID"
        });
    }

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Project name is required"
        });
    }

    const sql = `
        UPDATE projects
        SET name = ?, description = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [name.trim(), description || "", id],
        (err, result) => {

            if (err) {
                return databaseError(res, err);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Project not found"
                });
            }

            res.json({
                message: "Project updated successfully"
            });
        }
    );
});

// ======================================================
// PROJECTS - DELETE
// ======================================================

app.delete("/projects/:id", (req, res) => {

    const id = req.params.id;

    if (!validId(id)) {
        return res.status(400).json({
            message: "Invalid project ID"
        });
    }

    db.query(
        "DELETE FROM projects WHERE id = ?",
        [id],
        (err, result) => {

            if (err) {
                return databaseError(res, err);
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

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    if (!validId(project_id)) {
        return res.status(400).json({
            message: "Valid project ID is required"
        });
    }

    const taskStatus = status || "pending";

    if (!["pending", "in progress", "completed"].includes(taskStatus)) {
        return res.status(400).json({
            message: "Invalid task status"
        });
    }

    const sql = `
        INSERT INTO tasks (title, description, status, project_id)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [title.trim(), description || "", taskStatus, project_id],
        (err, result) => {

            if (err) {
                return databaseError(res, err);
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
            return databaseError(res, err);
        }

        res.json(results);
    });
});

// ======================================================
// TASKS - GET ONE
// ======================================================

app.get("/tasks/:id", (req, res) => {

    const id = req.params.id;

    if (!validId(id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    db.query(
        "SELECT * FROM tasks WHERE id = ?",
        [id],
        (err, results) => {

            if (err) {
                return databaseError(res, err);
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

    if (!validId(id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    if (!validId(project_id)) {
        return res.status(400).json({
            message: "Valid project ID is required"
        });
    }

    if (!["pending", "in progress", "completed"].includes(status)) {
        return res.status(400).json({
            message: "Invalid task status"
        });
    }

    const sql = `
        UPDATE tasks
        SET title = ?, description = ?, status = ?, project_id = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [title.trim(), description || "", status, project_id, id],
        (err, result) => {

            if (err) {
                return databaseError(res, err);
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

    if (!validId(id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    db.query(
        "DELETE FROM tasks WHERE id = ?",
        [id],
        (err, result) => {

            if (err) {
                return databaseError(res, err);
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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
