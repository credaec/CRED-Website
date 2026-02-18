"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, Filter, ChevronRight } from "lucide-react";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

function ProjectsGrid() {
    const searchParams = useSearchParams();
    const currentService = searchParams.get("filter") || "all"; // 'structural', 'architectural', etc.
    const currentCategory = searchParams.get("category") || "all"; // 'residential', 'commercial', etc.

    // 1. SERVICES TABS (Level 1)
    const services = [
        { id: "all", label: "All Projects" },
        { id: "Structural", label: "Structural" },
        { id: "Architectural", label: "Architectural" },
        { id: "MEP", label: "MEP" },
        { id: "BIM", label: "BIM / VDC" },
    ];

    // 2. FILTER LOGIC
    // Step A: Filter by Service
    const serviceFilteredProjects = currentService === "all"
        ? projects
        : projects.filter(p => (p.service?.toLowerCase() === currentService.toLowerCase()) || (p.category.toLowerCase() === currentService.toLowerCase())); // Fallback for legacy links

    // Step B: Get Dynamic Categories based on Service Selection
    // We only show category tabs if a specific service is selected (not 'all')
    const availableCategories = Array.from(new Set(serviceFilteredProjects.map(p => p.category))).sort();

    // Step C: Filter by Category
    const finalFilteredProjects = currentCategory === "all"
        ? serviceFilteredProjects
        : serviceFilteredProjects.filter(p => p.category.toLowerCase() === currentCategory.toLowerCase());

    return (
        <div className="container mx-auto px-6 py-12">
            {/* LEVEL 1: SERVICE TABS */}
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
                {services.map((svc) => {
                    const isActive = currentService.toLowerCase() === svc.id.toLowerCase();
                    return (
                        <Link
                            key={svc.id}
                            href={svc.id === "all" ? "/projects" : `/projects?filter=${svc.id.toLowerCase()}`}
                            scroll={false}
                        >
                            <span
                                className={cn(
                                    "inline-flex items-center px-5 py-2.5 rounded-full text-sm font-bold tracking-wide uppercase transition-all duration-300 cursor-pointer border",
                                    isActive
                                        ? "bg-primary text-white border-primary shadow-lg scale-105"
                                        : "bg-white text-gray-500 border-gray-200 hover:border-accent-orange hover:text-accent-orange hover:shadow-sm"
                                )}
                            >
                                {svc.label}
                            </span>
                        </Link>
                    )
                })}
            </div>

            {/* LEVEL 2: CATEGORY TABS (Only if Service is selected) */}
            {currentService !== "all" && availableCategories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-12 justify-center animate-fade-in-up">
                    <Link
                        href={`/projects?filter=${currentService}`}
                        scroll={false}
                    >
                        <span
                            className={cn(
                                "inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border",
                                currentCategory === "all"
                                    ? "bg-accent-orange text-white border-accent-orange"
                                    : "bg-gray-50 text-gray-400 border-gray-100 hover:bg-gray-100"
                            )}
                        >
                            All {currentService}
                        </span>
                    </Link>
                    {availableCategories.map((cat) => (
                        <Link
                            key={cat}
                            href={`/projects?filter=${currentService}&category=${cat.toLowerCase()}`}
                            scroll={false}
                        >
                            <span
                                className={cn(
                                    "inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border",
                                    currentCategory.toLowerCase() === cat.toLowerCase()
                                        ? "bg-accent-orange text-white border-accent-orange"
                                        : "bg-gray-50 text-gray-400 border-gray-100 hover:bg-gray-100"
                                )}
                            >
                                {cat}
                            </span>
                        </Link>
                    ))}
                </div>
            )}

            {/* RESULTS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {finalFilteredProjects.map((project) => {
                    const isClickable = project.hasCaseStudy;

                    const CardContent = (
                        <div className="relative h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 flex flex-col">
                            {/* Image Container */}
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className={cn("object-cover transition-transform duration-700", isClickable && "group-hover:scale-110")}
                                />
                                {isClickable && (
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                )}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-primary shadow-lg flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent-orange"></span>
                                    {project.category}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 flex flex-col grow">
                                <div className="mb-4">
                                    <h3 className={cn("text-2xl font-bold text-primary transition-colors duration-300 leading-tight", isClickable && "group-hover:text-accent-orange")}>
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-2 flex items-center gap-2">
                                        {project.location}
                                    </p>
                                </div>
                                <p className="text-gray-600 line-clamp-3 mb-6 text-sm leading-relaxed grow">
                                    {project.description}
                                </p>

                                {/* View Button - Only for Case Studies */}
                                {isClickable && (
                                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all mt-auto border-t border-gray-100 pt-6">
                                        View Case Study <ArrowRight size={14} className="text-accent-orange" />
                                    </div>
                                )}
                            </div>
                        </div>
                    );

                    return isClickable ? (
                        <Link key={project.id} href={`/projects/${project.id}`} className="group block h-full">
                            {CardContent}
                        </Link>
                    ) : (
                        <div key={project.id} className="group block h-full cursor-default">
                            {CardContent}
                        </div>
                    );
                })}
            </div>

            {finalFilteredProjects.length === 0 && (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">No projects found in this category.</p>
                    <Link href="/projects">
                        <Button variant="link" className="text-accent-orange mt-2">View All Projects</Button>
                    </Link>
                </div>
            )}
        </div>
    );
}

export default function ProjectsPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[50vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
                    <Image
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                        alt="Projects Hero"
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                        Featured <span className="text-accent-orange">Portfolio</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
                        A curated selection of our diverse engineering and design achievements across the nation.
                    </p>
                </div>
            </section>

            <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading Projects...</div>}>
                <ProjectsGrid />
            </Suspense>

            {/* CTA */}
            <section className="py-24 bg-gray-50 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Have a Similar Project?</h2>
                    <Link href="/contact">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-10 rounded-full text-lg shadow-lg">
                            Get a Quote
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
