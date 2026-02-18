import { Activity, FileText, MessageSquare, Users } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <p className="text-gray-500">Overview of your website activity.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[
                    { title: "Total Projects", value: "12", icon: FileText, color: "text-blue-600" },
                    { title: "Active Inquiries", value: "5", icon: MessageSquare, color: "text-orange-600" },
                    { title: "Total Services", value: "8", icon: Activity, color: "text-green-600" },
                    { title: "Team Members", value: "4", icon: Users, color: "text-purple-600" },
                ].map((stat, i) => (
                    <div key={i} className="p-6 bg-white rounded-xl border shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                            <h3 className="text-2xl font-bold">{stat.value}</h3>
                        </div>
                        <div className={`p-3 rounded-full bg-gray-50 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 bg-white p-6 rounded-xl border shadow-sm">
                    <h3 className="font-bold mb-4">Recent Inquiries</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-medium">John Smith</p>
                                    <p className="text-xs text-gray-500">Residential Project • New York</p>
                                </div>
                                <span className="text-sm text-gray-500">2h ago</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="col-span-3 bg-white p-6 rounded-xl border shadow-sm">
                    <h3 className="font-bold mb-4">Quick Actions</h3>
                    <div className="space-y-2">
                        <button className="w-full text-left px-4 py-3 rounded-lg text-sm hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                            + Add New Project
                        </button>
                        <button className="w-full text-left px-4 py-3 rounded-lg text-sm hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                            + Update Service Details
                        </button>
                        <button className="w-full text-left px-4 py-3 rounded-lg text-sm hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                            + Add Team Member
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
