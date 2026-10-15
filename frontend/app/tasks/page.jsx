import Link from "next/link";
import { Suspense } from "react";

async function TaskList() {
    const response = await fetch("http://localhost:3000/tasks", {
        cache: "no-store"
    });

    const tasks = await response.json();

    return (
        <div>
            {tasks.map((task) => (
                <div key={task.id} className="border p-4 mt-4">
                    <h2>{task.title}</h2>
                    <p>{task.description}</p>
                    <p>Status: {task.status}</p>
                </div>
            ))}
        </div>
    );
}

export default function Tasks() {
    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold">My Tasks</h1>

            <Suspense fallback={<p>Loading tasks...</p>}>
                <TaskList />
            </Suspense>

            <Link href="/">Back to Home</Link>
        </div>
    );
}