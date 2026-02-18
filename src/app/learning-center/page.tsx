"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, FileText, Video, ArrowRight, Search } from "lucide-react";

const featuredArticles = [
    {
        id: 1,
        title: "Understanding IBC 2021 Changes",
        category: "Code Updates",
        date: "Oct 12, 2023",
        summary: "A comprehensive guide to the major structural amendments in the latest International Building Code and how they affect your next project.",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop",
        link: "/learning-center/codes"
    },
    {
        id: 2,
        title: "Soft-Story Retrofit Case Study",
        category: "Case Studies",
        date: "Nov 05, 2023",
        summary: "How we retrofitted a 20-unit apartment complex in Los Angeles using a special moment frame system to preserve parking.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2031&auto=format&fit=crop",
        link: "/learning-center/case-studies"
    },
    {
        id: 3,
        title: "Frequently Asked Questions",
        category: "General",
        date: "Dec 15, 2023",
        summary: "Answers to common questions about our engineering process, licensing, and turnaround times.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        link: "/learning-center/faqs"
    }
];

export default function LearningCenterPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[50vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-950 via-primary to-blue-900/50 z-10" />
                    {/* Pattern background */}
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8 mx-auto">
                        <BookOpen size={14} className="text-accent-orange" />
                        <span className="text-xs font-bold text-white tracking-[0.2em] uppercase">Engineering Insights</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
                        Learning <span className="text-accent-orange">Center</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
                        Stay ahead of the curve with our technical articles, white papers, and industry updates.
                    </p>
                </div>
            </section>

            {/* 2. SEARCH / FILTER BAR */}
            <section className="sticky top-20 z-30 bg-white border-b border-gray-100 shadow-sm py-4">
                <div className="container mx-auto px-6 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                        <Button variant="ghost" className="text-primary font-bold bg-gray-100">All</Button>
                        <Button variant="ghost" className="text-gray-500 hover:text-primary">Codes & Standards</Button>
                        <Button variant="ghost" className="text-gray-500 hover:text-primary">Software Tutorials</Button>
                        <Button variant="ghost" className="text-gray-500 hover:text-primary">Case Studies</Button>
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search articles..."
                            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange text-sm bg-gray-50"
                        />
                    </div>
                </div>
            </section>

            {/* 3. FEATURED CONTENT */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredArticles.map((article) => (
                            <article key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
                                <div className="relative h-60 overflow-hidden">
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-sm text-xs font-bold text-primary uppercase tracking-wider">
                                        {article.category}
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col grow">
                                    <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-accent-orange"></span>
                                        {article.date}
                                    </div>
                                    <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent-orange transition-colors">
                                        {article.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6 grow">
                                        {article.summary}
                                    </p>
                                    <div className="flex items-center text-accent-orange font-bold text-sm uppercase tracking-widest gap-2">
                                        Read Article <ArrowRight size={16} />
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. RESOURCE KITS */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="bg-primary rounded-3xl p-10 md:p-16 relative overflow-hidden text-center md:text-left">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-orange/10 -skew-x-12 transform translate-x-20"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                            <div className="space-y-6 max-w-2xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-white">Download Our Engineer's Toolkit</h2>
                                <p className="text-gray-300 text-lg">
                                    Get free access to our standard detail library checklists, beam calculation spreadsheets, and seismic design quick-reference guides.
                                </p>
                                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                                    <div className="flex items-center gap-2 text-white/80 bg-white/10 px-4 py-2 rounded-lg">
                                        <FileText size={18} /> Beam Calcs.elsx
                                    </div>
                                    <div className="flex items-center gap-2 text-white/80 bg-white/10 px-4 py-2 rounded-lg">
                                        <FileText size={18} /> Detail_Lib.dwg
                                    </div>
                                </div>
                            </div>
                            <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-8 px-12 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform min-w-[200px]">
                                Download Now
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
