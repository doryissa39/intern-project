import { Outlet } from "react-router-dom";
import Sidebar from "../../components/sidebar";

function AdminLayout() {
    return (
        <div>
            <Sidebar />

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;