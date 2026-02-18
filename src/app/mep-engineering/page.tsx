"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Shield, Layers, PenTool, FileCheck, Home as HomeIcon, Building2, Wind, Activity, Users, Anchor, Hammer, Zap, Clock, Quote, Star, MousePointerClick, Droplets, Thermometer, Lightbulb } from "lucide-react";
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

export default function MEPHome() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO: MEP Focus */}
            <section className="relative w-full min-h-screen flex flex-col justify-center bg-primary overflow-hidden pb-32 md:pb-0">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
                    <Image
                        src="/images/mep-hero-professional.png"
                        alt="MEP Engineering"
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="max-w-5xl space-y-8 animate-fade-in-up">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-accent-orange"></span>
                                <span className="text-xs md:text-sm font-bold text-white tracking-[0.2em] uppercase">
                                    MEP Engineering • Nationwide Coverage
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] text-balance">
                                <Typewriter text="Efficient MEP Engineering for High-Performance Buildings" delay={30} />
                            </h1>

                            <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-6 border-l-4 border-accent-orange">
                                Mechanical • Electrical • Plumbing • Fire Protection
                            </p>

                            <div className="flex flex-col md:flex-row gap-6 pt-4">
                                <Link href="/contact" className="group">
                                    <Button size="lg" className="h-14 pl-8 pr-8 bg-accent-orange hover:bg-orange-600 text-white font-bold text-sm tracking-widest uppercase rounded-full shadow-lg flex items-center gap-3 transition-all duration-300 hover:scale-105">
                                        Schedule a Consultation
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link href="/projects?filter=mep" className="group">
                                    <Button size="lg" variant="outline" className="h-14 pl-8 pr-8 bg-transparent text-white border-white hover:bg-white hover:text-black font-bold text-sm tracking-widest uppercase rounded-full flex items-center gap-3 transition-all duration-300">
                                        View MEP Projects
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* 2. ABOUT US (MEP Focus) */}
            < section className="py-24 bg-white relative overflow-hidden" >
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="w-full lg:w-1/2 relative group">
                            <div className="relative overflow-hidden rounded-sm shadow-2xl">
                                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop"
                                    alt="MEP Engineering Systems"
                                    className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2 space-y-8">
                            <div>
                                <span className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4 block">Systems Engineering</span>
                                <h2 className="text-4xl font-bold text-primary leading-tight mb-6">
                                    Design for Efficiency & <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-accent-yellow">Sustainability</span>
                                </h2>
                                <div className="w-20 h-1.5 bg-primary mb-8"></div>
                            </div>

                            <p className="text-lg text-secondary leading-relaxed font-light text-justify">
                                Credence MEP Engineering focuses on creating buildings that breathe, power up efficiently, and operate seamlessly. We design robust mechanical, electrical, and plumbing systems that balance occupant comfort with energy efficiency and long-term operational savings.
                            </p>

                            <p className="text-lg text-secondary leading-relaxed font-light text-justify">
                                Our team understands the critical role of MEP systems in modern construction. From complex HVAC load calculations to precision electrical distribution layouts, we deliver coordinated designs that integrate perfectly with architectural and structural elements, minimizing clashes and maximizing performance.
                            </p>
                        </div>
                    </div>
                </div>
            </section >

            {/* 3. SERVICES (MEP) */}
            < section className="py-24 bg-gray-50 border-t border-gray-100" >
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4">Core Specialization</h2>
                        <h3 className="text-4xl font-bold text-primary tracking-tight mb-6">MEP Engineering Services</h3>
                        <p className="text-secondary font-light text-lg">
                            Integrated building systems design for optimal performance and code compliance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "HVAC Design", desc: "Energy-efficient heating, ventilation, and air conditioning systems tailored to building load requirements.", icon: <Thermometer size={24} /> },
                            { title: "Electrical Engineering", desc: "Power distribution, lighting design, and low-voltage systems for commercial and residential facilities.", icon: <Zap size={24} /> },
                            { title: "Plumbing Design", desc: "Water supply, sanitary sewer, and storm drainage systems designed for reliability and code compliance.", icon: <Droplets size={24} /> },
                            { title: "Fire Protection", desc: "Fire alarm and suppression system design ensuring safety and adherence to NFPA standards.", icon: <Shield size={24} /> },
                            { title: "Lighting Design", desc: "Photometric analysis and architectural lighting plans to enhance space aesthetics and functionality.", icon: <Lightbulb size={24} /> },
                            { title: "Energy Modeling", desc: "Analysis and simulation to optimize building energy performance and achieve sustainability goals.", icon: <Activity size={24} /> },
                        ].map((service, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-accent-orange/30 transition-all duration-300 group">
                                <div className="w-12 h-12 bg-gray-50 text-accent-orange rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-orange group-hover:text-white transition-colors">
                                    {service.icon}
                                </div>
                                <h4 className="text-xl font-bold text-primary mb-3">{service.title}</h4>
                                <p className="text-secondary leading-relaxed mb-6">{service.desc}</p>
                                <Link href="/expertise/mep" className="text-xs font-bold text-accent-orange uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                                    Learn More <ArrowRight size={14} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* 4. FEATURED MEP PROJECTS */}
            <section className="py-24 bg-primary text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/blueprint-bg.jpg')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                        <div>
                            <h2 className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4">Our Portfolio</h2>
                            <h3 className="text-4xl font-bold tracking-tight">Featured MEP Projects.</h3>
                        </div>
                        <p className="text-gray-300 max-w-md text-right hidden md:block">
                            Explore our diverse portfolio of mechanical, electrical, and plumbing engineering excellence.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* MEP Project 1 */}
                        <Link href="/projects?filter=hvac" className="group relative h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-accent-orange/50 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                            <img src="https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop" alt="Highland Heights MEP" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <div className="w-10 h-10 bg-accent-orange text-white rounded flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <Wind size={20} />
                                </div>
                                <h4 className="text-2xl font-bold mb-2 text-white">Highland Heights</h4>
                                <p className="text-gray-200 text-sm mb-4 font-medium leading-snug">Complete HVAC & Electrical update for a historic mixed-use retrofit in Denver, CO.</p>
                                <span className="text-xs font-bold text-accent-orange uppercase tracking-widest flex items-center gap-2">
                                    View Project <ArrowRight size={14} />
                                </span>
                            </div>
                        </Link>

                        {/* MEP Project 2 */}
                        <Link href="/projects?filter=electrical" className="group relative h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-accent-orange/50 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" alt="Commercial Electrical" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <div className="w-10 h-10 bg-accent-orange text-white rounded flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <Zap size={20} />
                                </div>
                                <h4 className="text-2xl font-bold mb-2 text-white">Tech Hub Power</h4>
                                <p className="text-gray-200 text-sm mb-4 font-medium leading-snug">High-capacity power distribution and lighting controls for a 50k sq ft office in Austin, TX.</p>
                                <span className="text-xs font-bold text-accent-orange uppercase tracking-widest flex items-center gap-2">
                                    View Project <ArrowRight size={14} />
                                </span>
                            </div>
                        </Link>

                        {/* MEP Project 3 */}
                        <Link href="/projects?filter=plumbing" className="group relative h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-accent-orange/50 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                            <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2000&auto=format&fit=crop" alt="Industrial Plumbing" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <div className="w-10 h-10 bg-accent-orange text-white rounded flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <Activity size={20} />
                                </div>
                                <h4 className="text-2xl font-bold mb-2 text-white">Industrial Piping</h4>
                                <p className="text-gray-200 text-sm mb-4 font-medium leading-snug">Complex plumbing and process piping desgin for a manufacturing facility in Ohio.</p>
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
                        Let&apos;s Engineer Efficiency.
                    </h2>
                    <p className="text-lg text-secondary mb-10 max-w-xl mx-auto font-light">
                        Ready to optimize your building systems? Contact us for an MEP consultation.
                    </p>
                    <Button size="lg" className="h-14 px-10 bg-accent-orange text-white hover:bg-primary rounded-full text-sm tracking-widest font-bold uppercase transition-colors shadow-lg" asChild>
                        <Link href="/contact">Get in Touch</Link>
                    </Button>
                </div>
            </section>

        </div >
    );
}
