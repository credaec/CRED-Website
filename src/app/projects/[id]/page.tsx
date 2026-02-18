import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Maximize2, CheckCircle, TrendingUp } from "lucide-react";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    return projects.map((project) => ({
        id: project.id,
    }));
}

export default async function ProjectDetailPage({ params }: Props) {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO HEADER */}
            <section className="relative h-[60vh] md:h-[70vh] w-full bg-primary">
                <div className="absolute inset-0">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-10">
                    <div className="container mx-auto">
                        <Link href="/projects" className="inline-flex items-center text-white/80 hover:text-accent-orange mb-6 transition-colors font-bold text-sm uppercase tracking-widest">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Portfolio
                        </Link>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div className="space-y-4 animate-fade-in-up">
                                <span className="px-4 py-1.5 bg-accent-orange text-white text-xs font-bold uppercase tracking-widest rounded-full">
                                    {project.category}
                                </span>
                                <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">{project.title}</h1>
                                <div className="flex items-center gap-6 text-gray-300 text-sm md:text-base">
                                    <span className="flex items-center gap-2"><MapPin size={16} /> {project.location}</span>
                                    <span className="flex items-center gap-2"><Calendar size={16} /> Completed {project.stats.year}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. STATS & OVERVIEW */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
                        {/* Left: Summary */}
                        <div className="lg:col-span-2 space-y-8">
                            <h2 className="text-3xl font-bold text-primary">Project Overview</h2>
                            <p className="text-lg text-gray-600 leading-relaxed font-light">
                                {project.description}
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                This project represents our commitment to precision and design excellence. Working closely with the client and architectural team, we delivered a solution that not only met the structural requirements but enhanced the overall aesthetic vision.
                            </p>

                            {/* Challenge / Solution Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                                <div className="bg-red-50 p-8 rounded-2xl border-l-4 border-red-400">
                                    <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
                                        <Maximize2 size={20} /> The Challenge
                                    </h3>
                                    <p className="text-red-800/80 leading-relaxed text-sm">
                                        {project.challenge || "Complex site conditions and tight zoning restrictions required a unique structural approach to maximize usable square footage without compromising stability."}
                                    </p>
                                </div>
                                <div className="bg-green-50 p-8 rounded-2xl border-l-4 border-green-400">
                                    <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                                        <CheckCircle size={20} /> The Solution
                                    </h3>
                                    <p className="text-green-800/80 leading-relaxed text-sm">
                                        {project.solution || "We utilized a hybrid steel and wood framing system (Type V) to achieve the open spans desired by the client while keeping construction costs efficient."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Project Data */}
                        <div className="lg:col-span-1">
                            <div className="bg-surface p-8 rounded-2xl border border-gray-100 shadow-lg sticky top-32">
                                <h3 className="text-xl font-bold text-primary mb-6 border-b border-gray-200 pb-4">Project Data</h3>
                                <div className="space-y-6">
                                    <div>
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Total Area</span>
                                        <span className="text-2xl font-bold text-primary">{project.stats.area}</span>
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Project Value</span>
                                        <span className="text-2xl font-bold text-primary">{project.stats.value}</span>
                                    </div>
                                    {project.stats.timeline && (
                                        <div>
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Timeline</span>
                                            <span className="text-2xl font-bold text-primary">{project.stats.timeline}</span>
                                        </div>
                                    )}
                                    <div>
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Services Provided</span>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600">Structural Engineering</span>
                                            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600">Foundation Design</span>
                                            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600">Permitting</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-10 pt-6 border-t border-gray-200">
                                    <Link href="/contact">
                                        <Button className="w-full bg-primary text-white font-bold py-6">
                                            Discuss Similar Project
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. IMAGE GALLERY (Placeholder layout) */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-12 text-center">Project Gallery</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-md">
                            <Image src={project.image} alt="Detail Shot 1" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-md">
                            {/* Using same image for demo, would be different in real app */}
                            <Image src={project.image} alt="Detail Shot 2" fill className="object-cover hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
