"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Box, Layers, Workflow, Eye, Database, Share2 } from "lucide-react";

export default function BIMEngineeringPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[80vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 via-purple-900/60 to-transparent z-10" />
                    <Image
                        src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                        alt="BIM Digital Engineering Hero"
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
                            <span className="text-sm font-bold text-white tracking-[0.2em] uppercase">Digital Transformation</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                            BIM & Digital <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-400">
                                Engineering
                            </span>
                        </h1>

                        <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-1 border-l-4 border-accent-orange">
                            Build it twice. First virtually, then in reality. We leverage Building Information Modeling (BIM) to visualize, coordinate, and optimize your project before the first shovel hits the ground.
                        </p>

                        <div className="pt-8">
                            <Link href="/contact">
                                <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                                    Upgrade to BIM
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
                        <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1 border border-gray-100">
                            <Image
                                src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2070&auto=format&fit=crop"
                                alt="BIM Model on Screen"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-8">
                                <div className="text-white">
                                    <p className="font-bold text-2xl">LOD 400</p>
                                    <p className="opacity-80">Fabrication Ready Models</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8 order-1 lg:order-2">
                            <h2 className="text-4xl font-bold text-primary leading-tight">
                                Virtual Design & <br />
                                <span className="text-accent-orange">Construction (VDC)</span>
                            </h2>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    Modern construction demands modern tools. Our VDC team uses state-of-the-art software to create data-rich 3D models that serve as the single source of truth for the entire project team.
                                </p>
                                <p>
                                    By identifying clashes between structural, mechanical, and electrical elements during the design phase, we prevent costly field RFI's and change orders. Our BIM services bridge the gap between design intent and field execution.
                                </p>
                            </div>

                            <div className="flex gap-4 flex-wrap">
                                <div className="px-6 py-3 bg-purple-50 text-purple-700 rounded-lg font-bold">Revit</div>
                                <div className="px-6 py-3 bg-blue-50 text-blue-700 rounded-lg font-bold">Navisworks</div>
                                <div className="px-6 py-3 bg-green-50 text-green-700 rounded-lg font-bold">Tekla</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. KEY SERVICES */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">Services</span>
                        <h2 className="text-4xl font-bold text-primary mt-3 mb-6">BIM Solutions</h2>
                        <p className="text-gray-600 text-lg">Enhancing collaboration and accuracy throughout the building lifecycle.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-purple-500 hover:-translate-y-2 transition-transform">
                            <Box className="w-12 h-12 text-purple-600 mb-6" />
                            <h3 className="text-xl font-bold text-primary mb-3">3D Modeling (LOD 200-500)</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Creating detailed digital representations of physical and functional characteristics. From basic massing to fabrication-ready detailing.
                            </p>
                        </div>
                        {/* 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-blue-500 hover:-translate-y-2 transition-transform">
                            <Eye className="w-12 h-12 text-blue-600 mb-6" />
                            <h3 className="text-xl font-bold text-primary mb-3">Clash Detection</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Automated conflict resolution using Navisworks. We identify where pipes hit beams or ducts hit lights, and resolve them virtually.
                            </p>
                        </div>
                        {/* 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-green-500 hover:-translate-y-2 transition-transform">
                            <Share2 className="w-12 h-12 text-green-600 mb-6" />
                            <h3 className="text-xl font-bold text-primary mb-3">Clash Coordination</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Leading coordination meetings with all trade partners to ensure constructability and streamline the RFI process.
                            </p>
                        </div>
                        {/* 4 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-orange-500 hover:-translate-y-2 transition-transform">
                            <Database className="w-12 h-12 text-orange-600 mb-6" />
                            <h3 className="text-xl font-bold text-primary mb-3">Scan-to-BIM</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Converting laser scan point clouds of existing conditions into accurate Revit models for renovation and retrofit projects.
                            </p>
                        </div>
                        {/* 5 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-cyan-500 hover:-translate-y-2 transition-transform">
                            <Layers className="w-12 h-12 text-cyan-600 mb-6" />
                            <h3 className="text-xl font-bold text-primary mb-3">Family Creation</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Building parametric Revit families for manufacturers and specific project needs, ensuring accurate data scheduling.
                            </p>
                        </div>
                        {/* 6 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-red-500 hover:-translate-y-2 transition-transform">
                            <Workflow className="w-12 h-12 text-red-600 mb-6" />
                            <h3 className="text-xl font-bold text-primary mb-3">4D/5D Simulation</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Linking the BIM model to the construction schedule (time) and cost estimation data for advanced project controls.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA */}
            <section className="py-24 bg-primary text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-8">Ready to Digitalize Your Workflow?</h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Minimize risk and maximize efficiency with our expert BIM coordination services.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                            Get a BIM Quote
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
