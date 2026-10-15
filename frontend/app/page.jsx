import Link from "next/link";

export default function Home() {
    return (
        <div className="text-center p-10">

            <h1 className="text-4xl font-bold text-blue-600">
                Welcome to My Website
            </h1>

            <p className="text-gray-600 mt-4">
                Explore our projects and discover our work.
            </p>

            <Link
                href="/projects"
                className="inline-block bg-blue-600 text-white px-6 py-3 mt-6 rounded-lg"
            >
                View Projects
            </Link>

        </div>
    );
}