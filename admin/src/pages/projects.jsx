import { useEffect, useState } from "react";

function Projects() {
    // Stores all projects received from the backend
    const [projects, setProjects] = useState([]);

    // Form fields
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    // Used when editing a project
    const [editingId, setEditingId] = useState(null);

    // Loading and error states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Get projects when the page opens
    useEffect(() => {
        getProjects();
    }, []);

    // GET /projects
    const getProjects = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("http://localhost:3000/projects");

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

        // Clear old messages
        setError("");
        setSuccess("");

        // FORM VALIDATION
        if (!name.trim()) {
            setError("Project name is required.");
            return;
        }

        setLoading(true);

        try {
            let response;

            if (editingId) {
                // UPDATE
                response = await fetch(
                    `http://localhost:3000/projects/${editingId}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            name,
                            description,
                        }),
                    }
                );
            } else {
                // CREATE
                response = await fetch("http://localhost:3000/projects", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name,
                        description,
                        user_id: 1,
                    }),
                });
            }

            if (!response.ok) {
                throw new Error("Request failed");
            }

            // Show success message
            if (editingId) {
                setSuccess("Project updated successfully.");
            } else {
                setSuccess("Project created successfully.");
            }

            // Clear form
            setName("");
            setDescription("");
            setEditingId(null);

            // Reload projects
            getProjects();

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
                }
            );

            if (!response.ok) {
                throw new Error("Delete failed");
            }

            setSuccess("Project deleted successfully.");

            // Reload projects
            getProjects();

        } catch (error) {
            setError("Failed to delete project.");
        } finally {
            setLoading(false);
        }
    };

    // Put project data into form for editing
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

            {/* ERROR MESSAGE */}
            {error && (
                <p>
                    {error}
                </p>
            )}

            {/* SUCCESS MESSAGE */}
            {success && (
                <p>
                    {success}
                </p>
            )}

            {/* PROJECT FORM */}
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
                        : editingId
                        ? "Update Project"
                        : "Create Project"}
                </button>

                {editingId && (
                    <button type="button" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}

            </form>

            <hr />

            <h2>Project List</h2>

            {/* LOADING */}
            {loading && <p>Loading...</p>}

            {/* PROJECT LIST */}
            {!loading && projects.length === 0 && (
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