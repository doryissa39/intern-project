
import { useEffect, useState } from "react";

const API_URL = "https://taskflow-backend-j0jr.onrender.com";

function Tasks() {
    // Data from backend
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);

    // Form fields
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("pending");
    const [projectId, setProjectId] = useState("");

    // Page messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Get JWT token
    const getHeaders = () => ({
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
    });

    // Load data when page opens
    useEffect(() => {
        loadData();
    }, []);

    // Load tasks and projects
    const loadData = async () => {
        setLoading(true);
        setError("");

        try {
            const [tasksResponse, projectsResponse] = await Promise.all([
                fetch(`${API_URL}/tasks`, {
                    headers: getHeaders()
                }),
                fetch(`${API_URL}/projects`, {
                    headers: getHeaders()
                })
            ]);

            if (!tasksResponse.ok || !projectsResponse.ok) {
                throw new Error("Failed to load tasks or projects");
            }

            const tasksData = await tasksResponse.json();
            const projectsData = await projectsResponse.json();

            setTasks(tasksData);
            setProjects(projectsData);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Refresh tasks
    const getTasks = async () => {
        const response = await fetch(`${API_URL}/tasks`, {
            headers: getHeaders()
        });

        if (!response.ok) {
            throw new Error("Failed to refresh tasks");
        }

        const data = await response.json();
        setTasks(data);
    };

    // Create task
    const createTask = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!projectId) {
            setError("Please select a project.");
            return;
        }

        setSaving(true);

        try {
            const response = await fetch(`${API_URL}/tasks`, {
                method: "POST",
                headers: getHeaders(),
                body: JSON.stringify({
                    title: title.trim(),
                    description,
                    status,
                    project_id: Number(projectId)
                })
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || "Failed to create task"
                );
            }

            // Clear form
            setTitle("");
            setDescription("");
            setStatus("pending");
            setProjectId("");

            setSuccess("Task created successfully!");

            // Refresh task list
            await getTasks();

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        setError("");
        setSuccess("");

        try {
            const response = await fetch(`${API_URL}/tasks/${id}`, {
                method: "DELETE",
                headers: getHeaders()
            });

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            await getTasks();
            setSuccess("Task deleted successfully!");

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="tasks-page">
            <div className="tasks-container">

                <h1>Tasks</h1>

                {/* Create Task Form */}
                <form
                    onSubmit={createTask}
                    className="task-form"
                >
                    <h2>Create Task</h2>

                    <div className="form-group">
                        <label>Task Title</label>
                        <input
                            type="text"
                            placeholder="Task title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <input
                            type="text"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Status</label>
                        <select
                            className="block w-full max-w-[430px] h-[38px] px-3 border border-slate-300 rounded-md bg-white text-sm"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="pending">Pending</option>
                            <option value="in progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Select Project</label>

                        <select
                            className="block w-full max-w-[430px] h-[38px] px-3 border border-slate-300 rounded-md bg-white text-sm"
                            value={projectId}
                            onChange={(e) => setProjectId(e.target.value)}
                            required
                        >
                            <option value="">Choose a project</option>

                            {projects.map((project) => (
                                <option
                                    key={project.id}
                                    value={project.id}
                                >
                                    {project.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="create-btn"
                        disabled={saving || loading || projects.length === 0}
                    >
                        {saving ? "Creating..." : "Create Task"}
                    </button>
                </form>

                {projects.length === 0 && !loading && (
                    <p>No projects available. Create a project first.</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {success && (
                    <p className="success-message">{success}</p>
                )}

                {/* Task List */}
                <div className="task-list">
                    <h2>Task List</h2>

                    {loading ? (
                        <p>Loading tasks...</p>
                    ) : (
                        <>
                            {tasks.length === 0 && (
                                <p>No tasks found.</p>
                            )}

                            {tasks.map((task) => {
                                const project = projects.find(
                                    (p) => Number(p.id) === Number(task.project_id)
                                );

                                return (
                                    <div
                                        key={task.id}
                                        className="task-card"
                                    >
                                        <h3>{task.title}</h3>

                                        <p>{task.description}</p>

                                        <p>
                                            Status:
                                            <span className="task-status">
                                                {task.status}
                                            </span>
                                        </p>

                                        <p>
                                            Project: {project
                                                ? project.name
                                                : `ID ${task.project_id}`}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => deleteTask(task.id)}
                                            className="delete-btn"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                );
                            })}
                        </>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Tasks;
