"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, ClipboardCheck, PenTool, Ruler, BookOpen, Printer } from "lucide-react";

export default function ConstructionDocumentationPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[80vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-800/60 to-transparent z-10" />
                    <Image
                        src="/images/blueprints_and_stamps.png"
                        alt="Construction Documentation Hero"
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
                            <span className="text-sm font-bold text-white tracking-[0.2em] uppercase">Technical Precision</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                            Construction <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-400">
                                Documentation
                            </span>
                        </h1>

                        <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-1 border-l-4 border-accent-orange">
                            The bridge between design and reality. We deliver comprehensive, code-compliant drawing sets that ensure smooth permitting and accurate construction.
                        </p>

                        <div className="pt-8">
                            <Link href="/contact">
                                <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                                    Get Permit Ready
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
                        <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1 rotate-2 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src="/images/modern_structural_plans_stamped.png"
                                alt="Blueprints and Plans"
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="space-y-8 order-1 lg:order-2">
                            <h2 className="text-4xl font-bold text-primary leading-tight">
                                Details That Make the <br />
                                <span className="text-accent-orange">Difference</span>
                            </h2>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    Even the most beautiful design is useless if it can't be permitted or built. Our Construction Documentation (CD) team specializes in translating design intent into technical language that contractors understand and city officials approve.
                                </p>
                                <p>
                                    We function as an extension of your studio, producing high-volume, high-quality drawing sets with strict adherence to your rigorous CAD/BIM standards and local building codes (IBC/IRC).
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6 pt-4">
                                <div className="flex flex-col gap-2">
                                    <span className="text-5xl font-bold text-gray-200">01</span>
                                    <h4 className="font-bold text-primary text-xl">Accuracy</h4>
                                    <p className="text-sm text-gray-500">Triple-checked dimensions and references.</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-5xl font-bold text-gray-200">02</span>
                                    <h4 className="font-bold text-primary text-xl">Speed</h4>
                                    <p className="text-sm text-gray-500">24/7 production cycle for fast turnarounds.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. KEY OFFERINGS */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">Deliverables</span>
                        <h2 className="text-4xl font-bold text-primary mt-3 mb-6">Documentation Services</h2>
                        <p className="text-gray-600 text-lg">Detailed packages for every stage of development.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* 1 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-accent-orange mb-6">
                                <FileText />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Permit Sets</h3>
                            <p className="text-gray-600">
                                Complete drawing packages ready for city submission, including site plans, floor plans, elevations, and sections.
                            </p>
                        </div>
                        {/* 2 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6">
                                <ClipboardCheck />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Shop Drawings</h3>
                            <p className="text-gray-600">
                                Detailed fabrication drawings for steel, millwork, and precast concrete components.
                            </p>
                        </div>
                        {/* 3 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                                <PenTool />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Redline Markups</h3>
                            <p className="text-gray-600">
                                Fast conversion of engineer's redlines into clean CAD/Revit drawings.
                            </p>
                        </div>
                        {/* 4 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-6">
                                <BookOpen />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">As-Built Drawings</h3>
                            <p className="text-gray-600">
                                Accurate documentation of existing conditions or final constructed state for facilities management.
                            </p>
                        </div>
                        {/* 5 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-6">
                                <Ruler />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Millwork & Cabinetry</h3>
                            <p className="text-gray-600">
                                Detailed sections and elevations for custom joinery and interior fit-outs.
                            </p>
                        </div>
                        {/* 6 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 mb-6">
                                <Printer />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Marketing Floor Plans</h3>
                            <p className="text-gray-600">
                                Clean, stylized 2D and 3D floor plans for real estate brochures and sales materials.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA */}
            <section className="py-24 bg-primary text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-8">Need Clean, Precise Drawings?</h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Scale your production capacity today with our trusted documentation services.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                            View Sample Sets
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
