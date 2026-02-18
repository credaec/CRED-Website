import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { Edit, Plus, Trash } from "lucide-react";

export default function AdminProjectsPage() {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
                    <p className="text-gray-500">Manage your project portfolio.</p>
                </div>
                <Button className="bg-slate-900 text-white gap-2">
                    <Plus size={16} /> Add Project
                </Button>
            </div>

            <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500 font-medium border-b">
                        <tr>
                            <th className="px-6 py-4">Project Title</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Location</th>
                            <th className="px-6 py-4">Year</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {projects.map((project) => (
                            <tr key={project.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium">{project.title}</td>
                                <td className="px-6 py-4 text-gray-500">{project.category}</td>
                                <td className="px-6 py-4 text-gray-500">{project.location}</td>
                                <td className="px-6 py-4 text-gray-500">{project.stats.year}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button className="text-blue-600 hover:text-blue-800"><Edit size={16} /></button>
                                    <button className="text-red-600 hover:text-red-800"><Trash size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
