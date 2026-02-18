"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Zap, Droplets, Fan, CircuitBoard, Gauge } from "lucide-react";

export default function MEPEngineeringPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[80vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/60 to-transparent z-10" />
                    <Image
                        src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=2070&auto=format&fit=crop"
                        alt="MEP Engineering Hero"
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20">
                    <div className="max-w-4xl space-y-6 animate-fade-in-up">
                        <div className="flex items-center gap-3">
                            <span className="w-12 h-1 bg-accent-orange"></span>
                            <span className="text-sm font-bold text-white tracking-[0.2em] uppercase">Systems Engineering</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                            MEP <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-400">
                                Engineering
                            </span>
                        </h1>

                        <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-1 border-l-4 border-accent-orange">
                            Designing the central nervous system of your building. We provide integrated Mechanical, Electrical, and Plumbing drawings that ensure energy efficiency and comfort.
                        </p>

                        <div className="pt-8">
                            <Link href="/contact">
                                <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                                    Get Systems Design
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. OVERVIEW */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl font-bold text-primary leading-tight">
                                Integrated Systems for <br />
                                <span className="text-accent-orange">Peak Performance</span>
                            </h2>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    A building is more than just walls and a roof; it's a dynamic environment that needs to breathe, power up, and flow. Our MEP division specializes in creating systems that work harmoniously behind the scenes.
                                </p>
                                <p>
                                    We use advanced Revit MEP modeling to coordinate ductwork, piping, and conduit paths before construction begins, eliminating clashes and reducing change orders in the field. Our designs prioritize energy efficiency and sustainability.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-gray-50 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                                <div className="p-4 bg-blue-100 text-blue-600 rounded-full mb-4"><Fan size={32} /></div>
                                <h3 className="font-bold text-primary mb-2">Mechanical</h3>
                                <p className="text-sm text-gray-500">HVAC load calcs, duct layouts, and VRF systems.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                                <div className="p-4 bg-yellow-100 text-yellow-600 rounded-full mb-4"><Zap size={32} /></div>
                                <h3 className="font-bold text-primary mb-2">Electrical</h3>
                                <p className="text-sm text-gray-500">Lighting plans, power distribution, and load schedules.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                                <div className="p-4 bg-cyan-100 text-cyan-600 rounded-full mb-4"><Droplets size={32} /></div>
                                <h3 className="font-bold text-primary mb-2">Plumbing</h3>
                                <p className="text-sm text-gray-500">Water supply, drainage (DWV), and gas risers.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                                <div className="p-4 bg-red-100 text-red-600 rounded-full mb-4"><CircuitBoard size={32} /></div>
                                <h3 className="font-bold text-primary mb-2">Low Voltage</h3>
                                <p className="text-sm text-gray-500">Fire alarm, security, and data network planning.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. DETAILED SERVICES */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">Capabilities</span>
                        <h2 className="text-4xl font-bold text-primary mt-3 mb-6">MEP Services Breakdown</h2>
                    </div>

                    <div className="space-y-8">
                        {/* Mechanical */}
                        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border-l-4 border-blue-500 flex flex-col md:flex-row gap-8 items-start">
                            <div className="p-6 bg-blue-50 rounded-2xl shrink-0">
                                <Fan className="w-12 h-12 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-primary mb-4">Mechanical (HVAC) Engineering</h3>
                                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                    We provide residential and commercial HVAC design, including Manual J, S, and D calculations for accurate equipment sizing. Our expertise covers split systems, rooftop units (RTUs), and dedicated outside air systems (DOAS).
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Energy Modeling</span>
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Ventilation Calcs</span>
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">ComCheck</span>
                                </div>
                            </div>
                        </div>

                        {/* Electrical */}
                        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border-l-4 border-yellow-500 flex flex-col md:flex-row gap-8 items-start">
                            <div className="p-6 bg-yellow-50 rounded-2xl shrink-0">
                                <Zap className="w-12 h-12 text-yellow-600" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-primary mb-4">Electrical Engineering</h3>
                                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                    From single-line diagrams to photometric analysis for lighting compliance (T24). We design safe and reliable power distribution systems, including service entrance sections, panel schedules, and emergency power systems.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Photometric Plans</span>
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Short Circuit Analysis</span>
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Fault Current Studies</span>
                                </div>
                            </div>
                        </div>

                        {/* Plumbing */}
                        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border-l-4 border-cyan-500 flex flex-col md:flex-row gap-8 items-start">
                            <div className="p-6 bg-cyan-50 rounded-2xl shrink-0">
                                <Droplets className="w-12 h-12 text-cyan-600" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-primary mb-4">Plumbing Engineering</h3>
                                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                    Detailed isometric diagrams for water, waste, and vent piping. We ensure compliance with IPC and UPC codes, designing efficient hot water recirculation systems, grease interceptors, and storm water drainage.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Gas Riser Diagrams</span>
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Sewer Layouts</span>
                                    <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-600">Water Heater Sizing</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA */}
            <section className="py-24 bg-primary text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-8">Ready to Optimize Your Systems?</h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Maximize efficiency and minimize conflicts with our integrated MEP design services.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                            Request MEP Proposal
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
