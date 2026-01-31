import ProfileMenu from "@/components/profileMenu";

export default function AdminDashboard() {
    return (
        <div>
            <header className="flex justify-between items-center p-4 border-b">
                <h1 className="text-xl font-bold">Admin Dashboard</h1>
                <ProfileMenu/>
            </header>

            <main className="p-4">
                Admin content here
            </main>
        </div>
    );
}
