// ======================================================
// IMPORTS
// ======================================================

// Express helps us create our backend/API.
const express = require('express');

// This imports the MySQL connection we created in db.js.
const db = require('./db');

// Create our Express application.
const app = express();


// ======================================================
// MIDDLEWARE
// ======================================================

// This allows Express to understand JSON data.
//
// For example, when Postman sends:
//
// {
//   "name": "My Website"
// }
//
// Express can read it using req.body.
app.use(express.json());


// ======================================================
// PROJECTS - CREATE
// ======================================================

// POST /projects
//
// Used when we want to CREATE a new project.
//
// Postman sends JSON data to our backend.
app.post('/projects', (req, res) => {

    // Get the information sent by Postman.
    const { name, description, user_id } = req.body;

    // SQL query:
    // INSERT = add new data to the database.
    const sql = `
        INSERT INTO projects (name, description, user_id)
        VALUES (?, ?, ?)
    `;

    // The ? symbols are placeholders.
    // The values inside [ ] will replace them.
    db.query(sql, [name, description, user_id], (err, result) => {

        // If MySQL gives us an error,
        // send an error response.
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        // If everything worked,
        // tell Postman that the project was created.
        res.status(201).json({
            message: 'Project created successfully',
            project_id: result.insertId
        });
    });
});


// ======================================================
// PROJECTS - GET ALL
// ======================================================

// GET /projects
//
// Used to get ALL projects from MySQL.
app.get('/projects', (req, res) => {

    // SQL query:
    // SELECT = get/read data.
    // * = all columns.
    db.query('SELECT * FROM projects', (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        // Send the projects back to Postman as JSON.
        res.json(results);
    });
});


// ======================================================
// PROJECTS - GET ONE
// ======================================================

// GET /projects/5
//
// Used to get one specific project.
//
// :id means the ID comes from the URL.
app.get('/projects/:id', (req, res) => {

    // Get the ID from the URL.
    const id = req.params.id;

    // Find the project with this ID.
    const sql = 'SELECT * FROM projects WHERE id = ?';

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        // If no project was found.
        if (results.length === 0) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Send the project to Postman.
        res.json(results[0]);
    });
});


// ======================================================
// PROJECTS - UPDATE
// ======================================================

// PUT /projects/5
//
// Used to UPDATE an existing project.
app.put('/projects/:id', (req, res) => {

    // Get the project ID from the URL.
    const id = req.params.id;

    // Get the new information from Postman.
    const { name, description, user_id } = req.body;

    // SQL UPDATE query.
    const sql = `
        UPDATE projects
        SET name = ?, description = ?, user_id = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [name, description, user_id, id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Project not found'
                });
            }

            res.json({
                message: 'Project updated successfully'
            });
        }
    );
});


// ======================================================
// PROJECTS - DELETE
// ======================================================

// DELETE /projects/5//
// Used to DELETE a project.
app.delete('/projects/:id', (req, res) => {

    // Get the project ID from the URL.
    const id = req.params.id;

    // SQL DELETE query.
    const sql = 'DELETE FROM projects WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        res.json({
            message: 'Project deleted successfully'
        });
    });
});


// ======================================================
// TASKS - CREATE
// ======================================================

// POST /tasks
//
// Creates a new task.
app.post('/tasks', (req, res) => {

    // Get task information from Postman.
    const { title, description, status, project_id } = req.body;

    // SQL INSERT query.
    const sql = `
        INSERT INTO tasks (title, description, status, project_id)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [title, description, status, project_id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: 'Task created successfully',
                task_id: result.insertId
            });
        }
    );
});


// ======================================================
// TASKS - GET ALL
// ======================================================

// GET /tasks
//
// Gets all tasks.
app.get('/tasks', (req, res) => {

    // SQL SELECT query.
    db.query('SELECT * FROM tasks', (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        // Send tasks back as JSON.
        res.json(results);
    });
});


// ======================================================
// TASKS - GET ONE
// ======================================================

// GET /tasks/5
//
// Gets one specific task.
app.get('/tasks/:id', (req, res) => {

    // Get ID from the URL.
    const id = req.params.id;

    const sql = 'SELECT * FROM tasks WHERE id = ?';

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json(results[0]);
    });
});


// ======================================================
// TASKS - UPDATE
// ======================================================

// PUT /tasks/5
//
// Updates an existing task.
app.put('/tasks/:id', (req, res) => {

    const id = req.params.id;

    // Get the new task information.
    const { title, description, status, project_id } = req.body;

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
                return res.status(500).json({
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Task not found'
                });
            }

            res.json({
                message: 'Task updated successfully'
            });
        }
    );
});


// ======================================================
// TASKS - DELETE
// ======================================================

// DELETE /tasks/5
//
// Deletes an existing task.
app.delete('/tasks/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM tasks WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task deleted successfully'
        });
    });
});


// ======================================================
// START SERVER
// ======================================================

// Start our backend server on port 3000.
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});