import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <header className="bg-blue-600 text-white p-4">
                    <nav className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <h1 className="font-bold">My Website</h1>

                        <div className="flex gap-4">
                            <div className="flex gap-4">
    <Link href="/">Home</Link>
    <Link href="/projects">Projects</Link>
    <Link href="/tasks">Tasks</Link>
</div>
                        </div>
                    </nav>
                </header>

                <main>{children}</main>

                <footer className="bg-gray-200 text-black p-4 text-center">
                    © 2026 My Website
                </footer>
            </body>
        </html>
    );
}