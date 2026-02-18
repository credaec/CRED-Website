import { Inter } from "next/font/google";
import "../globals.css";
import Link from "next/link";
import { LayoutDashboard, FileText, Briefcase, Settings, LogOut } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "KBG Admin",
    description: "Admin Panel",
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-100 font-sans text-slate-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <h1 className="text-xl font-bold text-slate-900">KBG Admin</h1>
                </div>
                <nav className="flex-1 p-4 space-y-1">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-gray-100 text-slate-900">
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    <Link href="/admin/projects" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-gray-50 hover:text-slate-900">
                        <Briefcase size={18} /> Projects
                    </Link>
                    <Link href="/admin/services" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-gray-50 hover:text-slate-900">
                        <FileText size={18} /> Services
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-gray-50 hover:text-slate-900">
                        <Settings size={18} /> Settings
                    </Link>
                </nav>
                <div className="p-4 border-t">
                    <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md w-full">
                        <LogOut size={18} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="bg-white border-b h-16 flex items-center justify-between px-8 md:hidden">
                    <span className="font-bold">KBG Admin</span>
                </header>
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
