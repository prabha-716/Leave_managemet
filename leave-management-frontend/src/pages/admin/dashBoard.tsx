import { withAuth } from "@/utils/withAuth";

function AdminDashboard() {
    return <h1 className="p-6 text-xl">Admin Dashboard</h1>;
}

export default withAuth(AdminDashboard, "ADMIN");
