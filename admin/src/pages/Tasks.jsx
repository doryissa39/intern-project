import { useEffect, useState } from "react";

function Tasks() {
    // Store tasks from MySQL
    const [tasks, setTasks] = useState([]);

    // Form inputs
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("pending");
    const [projectId, setProjectId] = useState("2");

    // Error message
    const [error, setError] = useState("");

    // Load tasks when the page opens
    useEffect(() => {
        getTasks();
    }, []);

    // GET all tasks
    const getTasks = async () => {
        try {
            const response = await fetch("http://localhost:3000/tasks");

            if (!response.ok) {
                throw new Error("Failed to load tasks");
            }

            const data = await response.json();
            setTasks(data);

        } catch (error) {
            setError("Failed to load tasks.");
        }
    };

    // CREATE a new task
    const createTask = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch("http://localhost:3000/tasks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title,
                    description,
                    status,
                    project_id: Number(projectId),
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to create task");
            }

            // Clear form
            setTitle("");
            setDescription("");
            setStatus("pending");

            // Refresh task list
            await getTasks();

        } catch (error) {
            setError("Failed to create task.");
        }
    };

    // DELETE a task
    const deleteTask = async (id) => {
        setError("");

        try {
            const response = await fetch(
                `http://localhost:3000/tasks/${id}`,
                {
                    method: "DELETE",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            // Refresh the list after deleting
            await getTasks();

        } catch (error) {
            setError("Failed to delete task.");
        }
    };

    return (
        <div>
            <h2>Tasks</h2>

            {/* Create Task Form */}
            <form onSubmit={createTask}>
                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </select>

                <input
                    type="number"
                    placeholder="Project ID"
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    min="1"
                    required
                />

                <button type="submit">
                    Create Task
                </button>
            </form>

            {/* Show errors */}
            {error && <p>{error}</p>}

            <hr />

            <h2>Task List</h2>

            {/* Display all tasks */}
            {tasks.length === 0 && <p>No tasks found.</p>}

            {tasks.map((task) => (
                <div key={task.id}>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <p>Status: {task.status}</p>
                    <p>Project ID: {task.project_id}</p>

                    {/* Delete button */}
                    <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                    >
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default Tasks;