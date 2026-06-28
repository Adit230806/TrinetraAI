import { Outlet } from "@tanstack/react-router";
import { Sidebar } from "./sidebar";
import { Navbar } from "./navbar";

export function AppShell() {
  return (
    <div className="min-h-screen flex grid-bg">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar />
        <main className="flex-1 p-3 pt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
