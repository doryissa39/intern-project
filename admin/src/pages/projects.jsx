
import { useEffect, useState } from "react";

function Projects() {
    const [projects, setProjects] = useState([]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Get the JWT saved after login
    const getToken = () => localStorage.getItem("token");

    // Load projects when the page opens
    useEffect(() => {
        getProjects();
    }, []);

    // GET /projects
    const getProjects = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                "http://localhost:3000/projects",
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            );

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
                // UPDATE
                response = await fetch(
                    `http://localhost:3000/projects/${editingId}`,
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
                // CREATE
                response = await fetch(
                    "http://localhost:3000/projects",
                    {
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
                    }
                );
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
                `http://localhost:3000/projects/${id}`,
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

    // Fill form with project data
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
        <div>
            <h1>Projects</h1>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Project Name</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter project name"
                    />
                </div>

                <div>
                    <label>Description</label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter project description"
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Saving..."
                        : editingId !== null
                        ? "Update Project"
                        : "Create Project"}
                </button>

                {editingId !== null && (
                    <button type="button" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}
            </form>

            <hr />

            <h2>Project List</h2>

            {loading && <p>Loading...</p>}

            {!loading && projects.length === 0 && !error && (
                <p>No projects found.</p>
            )}

            {projects.map((project) => (
                <div key={project.id}>
                    <h3>{project.name}</h3>

                    <p>{project.description}</p>

                    <button onClick={() => editProject(project)}>
                        Edit
                    </button>

                    <button onClick={() => deleteProject(project.id)}>
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default Projects;
