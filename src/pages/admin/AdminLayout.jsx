import { Outlet } from "react-router";

export default function AdminLayout() {
  return (
    <>
      <header className="bg-gray-800 text-white p-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      </header>
      <Outlet />
      <footer className="bg-gray-800 text-white p-4 mt-auto text-center">
        &copy; 2024 Admin Panel. All rights reserved.
      </footer>
    </>
  );
}
