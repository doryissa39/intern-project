import Link from "next/link";
import { Suspense } from "react";
import ProjectCard from "../../components/ProjectCard";

export const metadata = {
    title: "My Projects",
    description: "View all projects on my website",
};

async function ProjectList() {

    const response = await fetch("http://localhost:3000/projects", {
        cache: "no-store"
    });

    const projects = await response.json();

    return (
        <div>
           {projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
))}
        </div>
    );
}

export default function Projects() {
    return (
        <div className="p-4 sm:p-6 lg:p-10">
            <h1 className="text-3xl font-bold">My Projects</h1>

            <Suspense fallback={<p>Loading projects...</p>}>
                <ProjectList />
            </Suspense>

            <Link href="/">Back to Home</Link>
        </div>
    );
}