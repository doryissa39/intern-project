import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside>
            <h2>Admin Panel</h2>

            <nav>
                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>

                <NavLink to="/projects">
                    Projects
                </NavLink>

                <NavLink to="/tasks">
                    Tasks
                </NavLink>

                <NavLink to="/users">
                    Users
                </NavLink>
            </nav>
        </aside>
    );
}

export default Sidebar;