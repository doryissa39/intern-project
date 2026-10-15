
import { useState } from "react";
import Login from "./components/Login";
import Projects from "./pages/Projects";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

    const [page, setPage] = useState("Dashboard");

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
    };

    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div>
            <h1>Admin Panel</h1>

            <nav>
                <button onClick={() => setPage("Dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => setPage("Projects")}>
                    Projects
                </button>

                <button onClick={() => setPage("Tasks")}>
                    Tasks
                </button>

                <button onClick={() => setPage("Users")}>
                    Users
                </button>
            </nav>

            {page === "Dashboard" && (
                <div>
                    <h2>Dashboard</h2>
                    <p>Welcome to the admin dashboard</p>
                </div>
            )}

            {page === "Projects" && <Projects />}

            {page === "Tasks" && <h2>Tasks</h2>}

            {page === "Users" && <h2>Users</h2>}

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default App;
