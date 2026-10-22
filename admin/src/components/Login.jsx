
import { useState } from "react";
import axios from "axios";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
            const response = await axios.post(
                "https://taskflow-backend-j0jr.onrender.com/api/login",
                {
                    email: email,
                    password: password
                }
            );

            localStorage.setItem("token", response.data.token);
            onLogin();
        } catch (err) {
            console.log("Login error:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                "Login failed"
            );
        }
    }

    return (
        <div class="container">
            <h2>Admin Login</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>

                {error && <p>{error}</p>}
            </form>
        </div>
    );
}

export default Login;
