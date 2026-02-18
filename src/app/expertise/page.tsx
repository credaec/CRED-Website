"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, PenTool, Zap, Box, FileText } from "lucide-react";

const expertiseAreas = [
    {
        title: "Structural Engineering",
        description: "Residential, commercial, and industrial structural design focused on safety and efficiency.",
        icon: <Building2 className="w-10 h-10" />,
        link: "/expertise/structural",
        color: "bg-blue-50 text-primary",
        image: "/images/usa-structural-framing-plans.png"
    },
    {
        title: "Architectural Design",
        description: "Creative concept design, 3D visualization, and comprehensive site planning.",
        icon: <PenTool className="w-10 h-10" />,
        link: "/expertise/architectural",
        color: "bg-orange-50 text-accent-orange",
        image: "/images/arch_commercial_az.png"
    },
    {
        title: "MEP Engineering",
        description: "Integrated Mechanical, Electrical, and Plumbing systems for optimal building performance.",
        icon: <Zap className="w-10 h-10" />,
        link: "/expertise/mep",
        color: "bg-blue-50 text-primary",
        image: "/images/mep-hero-professional.png"
    },
    {
        title: "BIM & Digital Engineering",
        description: "Virtual Design and Construction (VDC), clash detection, and digital twins.",
        icon: <Box className="w-10 h-10" />,
        link: "/expertise/bim",
        color: "bg-orange-50 text-accent-orange",
        image: "/images/structural_design_bim_work.png"
    },
    {
        title: "Construction Documentation",
        description: "High-precision permit sets, shop drawings, and detailing services.",
        icon: <FileText className="w-10 h-10" />,
        link: "/expertise/cd",
        color: "bg-blue-50 text-primary",
        image: "/images/modern_structural_plans_stamped.png"
    },
];

export default function ExpertisePage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[60vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-blue-900/40 z-10" />
                    <Image
                        src="/images/usa_structural_skyscraper_dusk.png"
                        alt="World Class Engineering"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8 mx-auto">
                        <span className="w-2 h-2 rounded-full bg-accent-orange animate-pulse"></span>
                        <span className="text-xs font-bold text-white tracking-[0.2em] uppercase">World-Class Capabilities</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8">
                        Our <span className="text-accent-orange">Expertise</span>
                    </h1>

                    <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light">
                        We deliver a comprehensive suite of AEC services, combining technical rigor with creative vision to solve complex challenges.
                    </p>
                </div>
            </section>

            {/* 2. EXPERTISE GRID */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {expertiseAreas.map((area, index) => (
                            <Link href={area.link} key={index} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                                <div className="relative h-64 overflow-hidden">
                                    <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/0 transition-colors" />
                                    <Image
                                        src={area.image}
                                        alt={area.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className={`absolute top-4 left-4 p-3 rounded-xl ${area.color} z-20 shadow-lg`}>
                                        {area.icon}
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col grow">
                                    <h3 className="text-2xl font-bold text-primary mb-3 flex items-center justify-between">
                                        {area.title}
                                        <ArrowRight className="-ml-4 opacity-0 group-hover:opacity-100 group-hover:ml-0 transition-all text-accent-orange" />
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-sm mb-6 grow">
                                        {area.description}
                                    </p>
                                    <span className="text-accent-orange font-bold text-sm uppercase tracking-widest group-hover:underline decoration-2 underline-offset-4">
                                        Learn More
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. CTA */}
            <section className="py-24 bg-white border-t border-gray-100 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Don't See What You Need?</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
                        Our multidisciplinary team loves a challenge. Reach out to discuss your unique project requirements.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-10 rounded-full text-lg shadow-lg">
                            Contact Our Engineers
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
