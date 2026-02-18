"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Building2, Ruler, Shield, Layers, Home, Hammer } from "lucide-react";

export default function StructuralEngineeringPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[80vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
                    <Image
                        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
                        alt="Structural Engineering Hero"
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
                            <span className="text-sm font-bold text-white tracking-[0.2em] uppercase">Core Expertise</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                            Structural <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-400">
                                Engineering
                            </span>
                        </h1>

                        <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-1 border-l-4 border-accent-orange">
                            We provide robust, code-compliant, and cost-effective structural designs for residential, commercial, and industrial projects across the USA.
                        </p>

                        <div className="pt-8">
                            <Link href="/contact">
                                <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                                    Start Your Project
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. OVERVIEW & APPROACH */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl font-bold text-primary leading-tight">
                                Engineering the Backbone <br />
                                of <span className="text-accent-orange">Modern Infrastructure</span>
                            </h2>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    At Credence AEC Innovations, structural engineering is our flagship discipline. We understand that the structural skeleton is the most critical component of any building—dictating safety, longevity, and functionality.
                                </p>
                                <p>
                                    Our team of expert structural engineers combines deep technical knowledge with advanced software capabilities to deliver designs that are optimized for material efficiency and constructability. Specialized in USA Building Codes, we deliver stamp-ready drawing sets and coordinate seamlessly with your local Professional Engineer of Record (EOR) for final sealing.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6 pt-4">
                                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><Shield size={24} /></div>
                                    <span className="font-bold text-primary">Code Experts</span>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="p-3 bg-green-100 text-green-600 rounded-full"><Ruler size={24} /></div>
                                    <span className="font-bold text-primary">Precision Detailed</span>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/structural_design_bim_work.png"
                                alt="Structural Design Office"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. KEY SERVICES GRID */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">Capabilities</span>
                        <h2 className="text-4xl font-bold text-primary mt-3 mb-6">Our Structural Services</h2>
                        <p className="text-gray-600 text-lg">Comprehensive solutions tailored to the diverse needs of the US construction market.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Service 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-orange-50 text-accent-orange rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent-orange group-hover:text-white transition-colors">
                                <Home size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Residential Engineering</h3>
                            <p className="text-secondary leading-relaxed mb-4">
                                Wood frame design, shear wall analysis, and foundation plans for single-family custom homes, ADUs, and multi-family units.
                            </p>

                        </div>

                        {/* Service 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Building2 size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Commercial Structures</h3>
                            <p className="text-secondary leading-relaxed mb-4">
                                Steel moment frames, concrete tilt-wall, and masonry design for retail centers, office buildings, and warehouses.
                            </p>

                        </div>

                        {/* Service 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                <Layers size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Foundation Design</h3>
                            <p className="text-secondary leading-relaxed mb-4">
                                Engineered plans for shallow and deep foundations, including post-tensioned slabs, pier-and-beam, and spread footings.
                            </p>

                        </div>

                        {/* Service 4 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                <Hammer size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Renovation & Retrofit</h3>
                            <p className="text-secondary leading-relaxed mb-4">
                                Load-bearing wall removal, seismic retrofitting, and structural modifications for remodels and additions.
                            </p>

                        </div>

                        {/* Service 5 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                                <Layers size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Specialty Structures & FEA</h3>
                            <p className="text-secondary leading-relaxed mb-4">
                                Advanced Finite Element Analysis (FEA) for complex aluminum designs, artistic sculptures, intricate ceiling decor, and large-scale signage.
                            </p>
                        </div>

                        {/* Service 6 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                <Layers size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Detailing & Shop Drawings</h3>
                            <p className="text-secondary leading-relaxed mb-4">
                                High-quality fabrication drawings for structural steel and rebar detailing to ensure seamless on-site assembly.
                            </p>

                        </div>
                    </div>
                </div>
            </section>

            {/* 4. SOFTWARE STACK */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-primary mb-12">Powered by Advanced Technology</h2>
                    <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-70">
                        {/* Text placeholders for Software Logos for now */}
                        <span className="text-2xl font-bold text-gray-400">AutoCAD</span>
                        <span className="text-2xl font-bold text-gray-400">Revit</span>
                        <span className="text-2xl font-bold text-gray-400">BIM360</span>
                        <span className="text-2xl font-bold text-gray-400">ENERCALC</span>
                        <span className="text-2xl font-bold text-gray-400">Forte</span>
                        <span className="text-2xl font-bold text-gray-400">RISA</span>
                        <span className="text-2xl font-bold text-gray-400">Tekla Tedds</span>
                        <span className="text-2xl font-bold text-gray-400">CFS</span>
                        <span className="text-2xl font-bold text-gray-400">IDEA StatiCa</span>
                        <span className="text-2xl font-bold text-gray-400">ETABS</span>
                        <span className="text-2xl font-bold text-gray-400">RCDC</span>
                        <span className="text-2xl font-bold text-gray-400">STAAD.Pro</span>
                        <span className="text-2xl font-bold text-gray-400">ClearCalc</span>
                        <span className="text-2xl font-bold text-gray-400">WoodWorks</span>
                    </div>
                </div>
            </section>

            {/* 5. CTA */}
            <section className="py-24 bg-primary text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-8">Need a Structural Engineer?</h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Get permit-ready drawings and reliable calculations for your next project.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                            Request a Quote
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
