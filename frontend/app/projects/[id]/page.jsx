import { Suspense } from "react";

async function ProjectInfo({ params }) {

    const { id } = await params;

    const response = await fetch(
        `http://localhost:3000/projects/${id}`,
        { cache: "no-store" }
    );

    if (!response.ok) {
        return <p>Project not found</p>;
    }

    const project = await response.json();

    return (
        <div>
            <h1>{project.name}</h1>
            <p>{project.description}</p>
            <p>Project ID: {project.id}</p>
        </div>
    );
}

export default function ProjectDetails({ params }) {
    return (
        <div className="p-10">
            <Suspense fallback={<p>Loading project...</p>}>
                <ProjectInfo params={params} />
            </Suspense>
        </div>
    );
}