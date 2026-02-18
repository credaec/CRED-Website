"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, CheckCircle2, TrendingUp, Layers } from "lucide-react";

export default function CaseStudiesPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 opacity-90" />
                    <Image
                        src="https://images.unsplash.com/photo-1542889601-399c4f3a8402?q=80&w=2070&auto=format&fit=crop"
                        alt="Case Studies Hero"
                        fill
                        className="object-cover mix-blend-overlay"
                        priority
                    />
                </div>
                <div className="container mx-auto px-6 relative z-10">
                    <Link href="/learning-center" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors text-sm font-bold uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Learning Center
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                        Engineering <span className="text-accent-orange">Case Studies</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl font-light leading-relaxed">
                        Deep dives into complex structural challenges. We analyze the technical constraints, the engineering solutions, and the final outcomes.
                    </p>
                </div>
            </section>

            {/* 2. CASE STUDY 1: SEISMIC RETROFIT */}
            <section className="py-20 bg-white border-b border-gray-100">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-12 items-start">
                        <div className="lg:w-1/2 space-y-8">
                            <div className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase tracking-wide">
                                Seismic Retrofit
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary">
                                Soft-Story Retrofit of a 1960s Apartment Complex
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                <strong>Location:</strong> Los Angeles, CA <br />
                                <strong>Challenge:</strong> A 20-unit apartment building identified as a "soft-story" hazard due to large ground-floor garage openings. The owner needed a cost-effective solution that minimized parking stall loss.
                            </p>

                            <div className="space-y-6">
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                    <h3 className="font-bold text-primary flex items-center gap-2 mb-3">
                                        <div className="p-1 bg-red-100 rounded text-red-600"><TrendingUp size={16} /></div>
                                        The Conflict
                                    </h3>
                                    <p className="text-gray-600 text-sm">
                                        Traditional shear walls would have obstructed 3 parking spaces, violating city zoning requirements for parking minimums.
                                    </p>
                                </div>
                                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                                    <h3 className="font-bold text-primary flex items-center gap-2 mb-3">
                                        <div className="p-1 bg-blue-100 rounded text-blue-600"><CheckCircle2 size={16} /></div>
                                        The Engineering Solution
                                    </h3>
                                    <p className="text-gray-700 text-sm">
                                        We designed a <strong>Special Moment Frame (SMF)</strong> system using cantilevered columns. This allowed us to reinforce the openings without adding walls that blocked vehicle access.
                                    </p>
                                </div>
                            </div>

                            <Button variant="outline" className="border-accent-orange text-accent-orange hover:bg-accent-orange hover:text-white">
                                Download Full Report (PDF)
                            </Button>
                        </div>
                        <div className="lg:w-1/2 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1599803158017-d25a837e2968?q=80&w=1961&auto=format&fit=crop"
                                alt="Construction Site"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur px-4 py-2 rounded-lg shadow-lg text-xs font-mono text-primary">
                                Fig 1. Steel Moment Frame Installation
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. CASE STUDY 2: HIGH WIND DESIGN */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row-reverse gap-12 items-start">
                        <div className="lg:w-1/2 space-y-8">
                            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wide">
                                High-Velocity Hurricane Zone
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary">
                                Coastal Luxury Villa: Defying Category 5 Winds
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                <strong>Location:</strong> Miami Beach, FL <br />
                                <strong>Challenge:</strong> Designing a modern aesthetic with floor-to-ceiling glass walls while meeting the strict Miami-Dade High Velocity Hurricane Zone (HVHZ) requirements (175+ mph wind loads).
                            </p>

                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                    <h3 className="font-bold text-primary flex items-center gap-2 mb-3">
                                        <div className="p-1 bg-orange-100 rounded text-accent-orange"><Layers size={16} /></div>
                                        Structural Strategy
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-2">
                                        We utilized a <strong>Reinforced Concrete (RC) skeletal structure</strong> combined with deep auger-cast piles.
                                    </p>
                                    <ul className="list-disc list-inside text-sm text-gray-500 space-y-1">
                                        <li>Impact-resistant glazing integration</li>
                                        <li>Continuous load path connectors for uplift uplift</li>
                                        <li>Isolating breakaway walls on the ground floor</li>
                                    </ul>
                                </div>
                            </div>

                            <Button variant="outline" className="border-accent-orange text-accent-orange hover:bg-accent-orange hover:text-white">
                                View Architectural Plans
                            </Button>
                        </div>
                        <div className="lg:w-1/2 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
                                alt="Modern Coastal Home"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute top-6 left-6 bg-accent-orange text-white px-4 py-2 rounded-lg shadow-lg text-xs font-bold uppercase tracking-wide">
                                Featured Project
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Have a Complex Challenge?</h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
                        We thrive on solving the "impossible." Let's discuss your project's unique constraints.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-10 rounded-full text-lg shadow-lg">
                            Consult an Engineer
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
