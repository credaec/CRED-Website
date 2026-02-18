"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Shield, Layers, PenTool, FileCheck, Home as HomeIcon, Building2, Wind, Activity, Users, Anchor, Hammer, Zap, Clock, Quote, Star, MousePointerClick } from "lucide-react";
import { projects, team } from "@/lib/data";
import { useState, useEffect } from "react";

// --- Typewriter Component ---
const Typewriter = ({ text, delay = 50 }: { text: string; delay?: number }) => {
    const [currentText, setCurrentText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setCurrentText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }, delay);
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, delay, text]);

    return <span>{currentText}<span className="animate-pulse">|</span></span>;
};

export default function ArchitecturalHome() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO: Architectural Focus */}
            <section className="relative w-full min-h-screen flex flex-col justify-center bg-primary overflow-hidden pb-32 md:pb-0">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop')" }}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="max-w-5xl space-y-8 animate-fade-in-up">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-accent-orange"></span>
                                <span className="text-xs md:text-sm font-bold text-white tracking-[0.2em] uppercase">
                                    Architectural Design • Nationwide Coverage
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] text-balance">
                                <Typewriter text="Visionary Architectural Design for Modern Living & Commercial Spaces" delay={30} />
                            </h1>

                            <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-6 border-l-4 border-accent-orange">
                                Planning • Design • Visualization • Interior
                            </p>

                            <div className="flex flex-col md:flex-row gap-6 pt-4">
                                <Link href="/contact" className="group">
                                    <Button size="lg" className="h-14 pl-8 pr-8 bg-accent-orange hover:bg-orange-600 text-white font-bold text-sm tracking-widest uppercase rounded-full shadow-lg flex items-center gap-3 transition-all duration-300 hover:scale-105">
                                        Schedule a Consultation
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link href="/projects?filter=architectural" className="group">
                                    <Button size="lg" variant="outline" className="h-14 pl-8 pr-8 bg-transparent text-white border-white hover:bg-white hover:text-black font-bold text-sm tracking-widest uppercase rounded-full flex items-center gap-3 transition-all duration-300">
                                        View Architectural Projects
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. ABOUT US (Architectural Focus) */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="w-full lg:w-1/2 relative group">
                            <div className="relative overflow-hidden rounded-sm shadow-2xl">
                                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2089&auto=format&fit=crop"
                                    alt="Architectural Planning"
                                    className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2 space-y-8">
                            <div>
                                <span className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4 block">Our Vision</span>
                                <h2 className="text-4xl font-bold text-primary leading-tight mb-6">
                                    Designing Spaces that <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-accent-yellow">Inspire</span>
                                </h2>
                                <div className="w-20 h-1.5 bg-primary mb-8"></div>
                            </div>

                            <p className="text-lg text-secondary leading-relaxed font-light text-justify">
                                At Credence, architecture is more than just aesthetics; it&apos;s about creating functional, sustainable, and inspiring environments. Our architectural team blends creativity with technical precision to deliver designs that resonate with the human experience while meeting practical requirements.
                            </p>

                            <p className="text-lg text-secondary leading-relaxed font-light text-justify">
                                From conceptual sketches to detailed construction documents, we guide you through every phase of the design process. Our integrated approach ensures that your vision is realized with structural integrity and operational efficiency, tailored to the specific needs of the US market.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SERVICES (Architectural) */}
            <section className="py-24 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4">Core Specialization</h2>
                        <h3 className="text-4xl font-bold text-primary tracking-tight mb-6">Architectural Design Services</h3>
                        <p className="text-secondary font-light text-lg">
                            Comprehensive architectural solutions for residential, commercial, and institutional projects.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Conceptual Design", desc: "Initial massing, sketches, and feasibility studies to define the project vision.", icon: <PenTool size={24} /> },
                            { title: "Residential Architecture", desc: "Custom homes, additions, and multi-family housing design focused on modern living.", icon: <HomeIcon size={24} /> },
                            { title: "Commercial Design", desc: "Retail, office, and mixed-use developments that maximize leaseable area and aesthetic appeal.", icon: <Building2 size={24} /> },
                            { title: "3D Visualization", desc: "Photorealistic renderings and walkthroughs to visualize your project before construction.", icon: <Layers size={24} /> },
                            { title: "Zoning & Planning", desc: "Navigating local zoning codes, setbacks, and land use regulations for optimal site usage.", icon: <FileCheck size={24} /> },
                            { title: "Interior Design", desc: "Space planning, material selection, and interior detailing for cohesive environments.", icon: <Hammer size={24} /> },
                        ].map((service, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-accent-orange/30 transition-all duration-300 group">
                                <div className="w-12 h-12 bg-gray-50 text-accent-orange rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-orange group-hover:text-white transition-colors">
                                    {service.icon}
                                </div>
                                <h4 className="text-xl font-bold text-primary mb-3">{service.title}</h4>
                                <p className="text-secondary leading-relaxed mb-6">{service.desc}</p>
                                <Link href="/expertise/architectural" className="text-xs font-bold text-accent-orange uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                                    Learn More <ArrowRight size={14} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. FEATURED ARCHITECTURAL PROJECTS */}
            <section className="py-24 bg-primary text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/blueprint-bg.jpg')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                        <div>
                            <h2 className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4">Our Portfolio</h2>
                            <h3 className="text-4xl font-bold tracking-tight">Featured Architectural Projects.</h3>
                        </div>
                        <p className="text-gray-300 max-w-md text-right hidden md:block">
                            Explore our diverse portfolio of architectural excellence across the USA.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Commercial Card */}
                        <Link href="/projects?filter=commercial" className="group relative h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-accent-orange/50 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                            <img src="/images/arch_commercial_az.png" alt="Commercial Architecture" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <div className="w-10 h-10 bg-accent-orange text-white rounded flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <Building2 size={20} />
                                </div>
                                <h4 className="text-2xl font-bold mb-2 text-white">Commercial</h4>
                                <p className="text-gray-200 text-sm mb-4 font-medium leading-snug">Luxury retail complex featuring modern facade design and optimized spatial flow in Arizona.</p>
                                <span className="text-xs font-bold text-accent-orange uppercase tracking-widest flex items-center gap-2">
                                    View Project <ArrowRight size={14} />
                                </span>
                            </div>
                        </Link>

                        {/* Residential Card */}
                        <Link href="/projects?filter=residential" className="group relative h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-accent-orange/50 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                            <img src="/images/arch_residential_co.png" alt="Residential Architecture" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <div className="w-10 h-10 bg-accent-orange text-white rounded flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <HomeIcon size={20} />
                                </div>
                                <h4 className="text-2xl font-bold mb-2 text-white">Residential</h4>
                                <p className="text-gray-200 text-sm mb-4 font-medium leading-snug">Contemporary multi-family residential development integrating sustainable design elements in Colorado.</p>
                                <span className="text-xs font-bold text-accent-orange uppercase tracking-widest flex items-center gap-2">
                                    View Project <ArrowRight size={14} />
                                </span>
                            </div>
                        </Link>

                        {/* Industrial Card */}
                        <Link href="/projects?filter=industrial" className="group relative h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-accent-orange/50 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                            <img src="/images/arch_industrial_fl.png" alt="Industrial Architecture" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <div className="w-10 h-10 bg-accent-orange text-white rounded flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <Layers size={20} />
                                </div>
                                <h4 className="text-2xl font-bold mb-2 text-white">Industrial</h4>
                                <p className="text-gray-200 text-sm mb-4 font-medium leading-snug">State-of-the-art logistics and distribution center utilizing efficient tilt-wall construction in Florida.</p>
                                <span className="text-xs font-bold text-accent-orange uppercase tracking-widest flex items-center gap-2">
                                    View Project <ArrowRight size={14} />
                                </span>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>



            {/* CTA */}
            <section className="py-24 bg-gray-50 text-center border-t border-gray-200">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-primary mb-6">
                        Let&apos;s Design something Iconic.
                    </h2>
                    <p className="text-lg text-secondary mb-10 max-w-xl mx-auto font-light">
                        Ready to shape the skyline? Contact us for architectural consultation.
                    </p>
                    <Button size="lg" className="h-14 px-10 bg-accent-orange text-white hover:bg-primary rounded-full text-sm tracking-widest font-bold uppercase transition-colors shadow-lg" asChild>
                        <Link href="/contact">Get in Touch</Link>
                    </Button>
                </div>
            </section>

        </div>
    );
}
