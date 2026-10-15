import Link from "next/link";

export default function ProjectCard({ project }) {
    return (
        <div className="border p-4 mt-4">
            <Link href={`/projects/${project.id}`}>
                <h2 className="text-blue-600 underline">
                    {project.name}
                </h2>
            </Link>

            <p>{project.description}</p>
        </div>
    );
}