
import { useEffect, useState } from "react";

const API_URL = "https://taskflow-backend-j0jr.onrender.com";

function Tasks() {
    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("pending");
    const [projectId, setProjectId] = useState("");

    const [error, setError] = useState("");

    // Get token saved after login
    const getToken = () => localStorage.getItem("token");

    // Load tasks when page opens
    useEffect(() => {
        getTasks();
    }, []);

    // GET tasks
    const getTasks = async () => {
        try {
            const response = await fetch(`${API_URL}/tasks`, {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            if (!response.ok) {
                throw new Error("Failed to load tasks");
            }

            const data = await response.json();
            setTasks(data);
            setError("");

        } catch (error) {
            setError("Failed to load tasks.");
        }
    };

    // CREATE task
    const createTask = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch(`${API_URL}/tasks`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${getToken()}`
                },
                body: JSON.stringify({
                    title,
                    description,
                    status,
                    project_id: Number(projectId)
                })
            });

            if (!response.ok) {
                throw new Error("Failed to create task");
            }

            setTitle("");
            setDescription("");
            setStatus("pending");
            setProjectId("");

            await getTasks();

        } catch (error) {
            setError("Failed to create task.");
        }
    };

    // DELETE task
    const deleteTask = async (id) => {
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/tasks/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            await getTasks();

        } catch (error) {
            setError("Failed to delete task.");
        }
    };

    return (
        <div>
            <h2>Tasks</h2>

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

            {error && <p>{error}</p>}

            <hr />

            <h2>Task List</h2>

            {tasks.length === 0 && <p>No tasks found.</p>}

            {tasks.map((task) => (
                <div key={task.id}>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <p>Status: {task.status}</p>
                    <p>Project ID: {task.project_id}</p>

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
