import { useState } from "react";
import Projects from "./pages/projects";
import Login from "./components/Login";
import Tasks from "./pages/Tasks";
import Users from "./pages/Users";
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
            <h1>Admin Panelss</h1>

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

            {page === "Tasks" && <Tasks />}

            {page === "Users" && <Users />}

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default App;
