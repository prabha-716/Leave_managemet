import { withAuth } from "@/utils/withAuth";

function EmployeeDashboard() {
    return (
        <h1 className="p-6 text-xl">
            Employee Dashboard
        </h1>
);
}

export default withAuth(EmployeeDashboard, "EMPLOYEE");
