import { useState } from "react";

function User({ username }) {

    const [loggedIn, setLoggedIn] = useState(false);

    function toggleLogin() {
        setLoggedIn(!loggedIn);
    }

    return (
        <div>
            <h2>User</h2>

            <p>Username: {username}</p>

            <p>
                Status: {loggedIn ? "Logged In" : "Logged Out"}
            </p>

            <button onClick={toggleLogin}>
                {loggedIn ? "Logout" : "Login"}
            </button>
        </div>
    );
}

export default User;