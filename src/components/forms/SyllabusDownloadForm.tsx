"use client";

import { useState } from "react";
import { X, Loader2, Download, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SyllabusDownloadFormProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SyllabusDownloadForm({ isOpen, onClose }: SyllabusDownloadFormProps) {
    if (!isOpen) return null;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        role: "Student/Engineer" // Hidden field default
    });

    const [status, setStatus] = useState({
        loading: false,
        success: false,
        error: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus({ loading: true, success: false, error: "" });

        try {
            const res = await fetch("/api/syllabus-request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to submit request");

            setStatus({ loading: false, success: true, error: "" });

            // Simulate download (In a real app, this would be a real file URL)
            setTimeout(() => {
                const link = document.createElement('a');
                link.href = '#'; // Replace with actual PDF path
                link.download = 'Credence_Training_Syllabus.pdf';
                document.body.appendChild(link);
                // link.click(); // Commented out to prevent actual error in demo
                document.body.removeChild(link);
            }, 1000);

        } catch (error) {
            setStatus({ loading: false, success: false, error: "Something went wrong. Please try again." });
        }
    };

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-in zoom-in-95 duration-200">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                    <X size={20} className="text-gray-500" />
                </button>

                {/* Header */}
                <div className="bg-primary p-8 text-white text-center">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Download size={24} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">Download Syllabus</h3>
                    <p className="text-blue-100 text-sm mt-2">Enter your details to receive the full curriculum.</p>
                </div>

                {/* Body */}
                <div className="p-8">
                    {status.success ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                                <CheckCircle size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-gray-800 mb-2">Success!</h4>
                            <p className="text-gray-600 mb-6">Your download should start automatically.</p>
                            <Button onClick={onClose} className="bg-primary text-white w-full">
                                Close
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    placeholder="+1 (555) 000-0000"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>

                            {status.error && (
                                <p className="text-red-500 text-sm text-center">{status.error}</p>
                            )}

                            <Button
                                type="submit"
                                disabled={status.loading}
                                className="w-full bg-accent-orange hover:bg-orange-600 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2"
                            >
                                {status.loading ? <Loader2 className="animate-spin" /> : "Download Now"}
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
