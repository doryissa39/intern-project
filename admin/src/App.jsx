import { useState } from "react";
import Login from "./components/Login";

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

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
                Dashboard | Projects | Tasks | Users
            </nav>

            <h2>Dashboard</h2>

            <p>Welcome to the admin dashboard</p>

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default App;

