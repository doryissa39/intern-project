
import { useEffect, useState } from "react";

// Deployed backend URL
const API_URL = "https://taskflow-backend-j0jr.onrender.com";

function Projects() {
    const [projects, setProjects] = useState([]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Get JWT token after login
    const getToken = () => localStorage.getItem("token");

    // Load projects when page opens
    useEffect(() => {
        getProjects();
    }, []);

    // GET all projects
    const getProjects = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}/projects`, {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            if (!response.ok) {
                throw new Error("Failed to load projects");
            }

            const data = await response.json();
            setProjects(data);

        } catch (error) {
            setError("Failed to load projects.");
        } finally {
            setLoading(false);
        }
    };

    // CREATE or UPDATE project
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!name.trim()) {
            setError("Project name is required.");
            return;
        }

        setLoading(true);

        try {
            let response;

            if (editingId !== null) {
                response = await fetch(
                    `${API_URL}/projects/${editingId}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${getToken()}`
                        },
                        body: JSON.stringify({
                            name,
                            description
                        })
                    }
                );

            } else {
                response = await fetch(`${API_URL}/projects`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${getToken()}`
                    },
                    body: JSON.stringify({
                        name,
                        description,
                        user_id: 1
                    })
                });
            }

            if (!response.ok) {
                throw new Error("Request failed");
            }

            if (editingId !== null) {
                setSuccess("Project updated successfully.");
            } else {
                setSuccess("Project created successfully.");
            }

            setName("");
            setDescription("");
            setEditingId(null);

            await getProjects();

        } catch (error) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // DELETE project
    const deleteProject = async (id) => {
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/projects/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Delete failed");
            }

            setSuccess("Project deleted successfully.");

            await getProjects();

        } catch (error) {
            setError("Failed to delete project.");
        } finally {
            setLoading(false);
        }
    };

    // Fill form for editing
    const editProject = (project) => {
        setEditingId(project.id);
        setName(project.name);
        setDescription(project.description || "");

        setError("");
        setSuccess("");
    };

    // Cancel editing
    const cancelEdit = () => {
        setEditingId(null);
        setName("");
        setDescription("");
        setError("");
        setSuccess("");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="mx-auto max-w-4xl">

                <h1 className="mb-6 text-3xl font-bold text-gray-800">
                    Projects
                </h1>

                {error && (
                    <p className="mb-4 rounded bg-red-100 p-3 text-red-700">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="mb-4 rounded bg-green-100 p-3 text-green-700">
                        {success}
                    </p>
                )}

                {/* Project Form */}
                <div className="mb-6 rounded-lg bg-white p-6 shadow-sm">

                    <h2 className="mb-4 text-xl font-semibold">
                        {editingId !== null
                            ? "Edit Project"
                            : "Create Project"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-4">
                            <label className="mb-2 block font-medium text-gray-700">
                                Project Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter project name"
                                className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="mb-2 block font-medium text-gray-700">
                                Description
                            </label>

                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Enter project description"
                                rows="3"
                                className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
                            />
                        </div>

                        <div className="flex gap-3">

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {loading
                                    ? "Saving..."
                                    : editingId !== null
                                    ? "Update Project"
                                    : "Create Project"}
                            </button>

                            {editingId !== null && (
                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="rounded-md bg-gray-500 px-5 py-2 text-white hover:bg-gray-600"
                                >
                                    Cancel
                                </button>
                            )}

                        </div>
                    </form>
                </div>

                {/* Project List */}
                <div className="rounded-lg bg-white p-6 shadow-sm">

                    <h2 className="mb-5 text-xl font-semibold text-gray-800">
                        Project List
                    </h2>

                    {loading && (
                        <p className="text-gray-500">Loading...</p>
                    )}

                    {!loading && projects.length === 0 && !error && (
                        <p className="text-gray-500">No projects found.</p>
                    )}

                    <div className="space-y-4">

                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="rounded-lg border border-gray-200 p-4"
                            >

                                <h3 className="mb-2 text-lg font-semibold text-gray-800">
                                    {project.name}
                                </h3>

                                <p className="mb-4 text-gray-600">
                                    {project.description}
                                </p>

                                <div className="flex gap-3">

                                    <button
                                        onClick={() => editProject(project)}
                                        className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteProject(project.id)}
                                        className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Projects;
