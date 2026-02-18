"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckSquare, ShieldCheck, FileCheck, Layers, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function QualityAssurance() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[60vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
                    <Image
                        src="/images/quality-assurance-hero.png"
                        alt="Quality Assurance"
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20">
                    <div className="max-w-4xl space-y-6 animate-fade-in-up">
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-accent-orange"></span>
                            <span className="text-xs md:text-sm font-bold text-white tracking-[0.2em] uppercase">
                                ISO 9001 Certified • Zero Errors
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] text-balance">
                            Uncompromising <br />
                            <span className="text-accent-orange">Quality Control</span>
                        </h1>

                        <p className="text-lg text-gray-300 max-w-2xl leading-relaxed font-light pl-1">
                            Our multi-tiered QA/QC process ensures that every drawing and calculation meets the highest industry standards before it ever reaches the field.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. THE PROCESS */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary">Our 4-Step QC Process</h2>
                        <p className="text-gray-600 text-lg">We believe in a "measure twice, cut once" philosophy applied to engineering design.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-200 -z-10"></div>

                        {/* Step 1 */}
                        <div className="bg-white p-8 rounded-sm shadow-lg border border-gray-100 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center border-4 border-white shadow-sm group-hover:bg-blue-600 transition-colors">
                                <Layers className="text-blue-600 w-8 h-8 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-primary">1. Self-Check</h3>
                            <p className="text-gray-600 text-sm">
                                Every engineer performs a rigorous self-review of their calculations and models against the project design criteria.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-white p-8 rounded-sm shadow-lg border border-gray-100 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center border-4 border-white shadow-sm group-hover:bg-accent-orange transition-colors">
                                <CheckSquare className="text-accent-orange w-8 h-8 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-primary">2. Peer Review</h3>
                            <p className="text-gray-600 text-sm">
                                A senior engineer, independent of the project team, reviews the design for optimization, logic, and constructability.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-white p-8 rounded-sm shadow-lg border border-gray-100 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center border-4 border-white shadow-sm group-hover:bg-green-600 transition-colors">
                                <ShieldCheck className="text-green-600 w-8 h-8 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-primary">3. Code Compliance</h3>
                            <p className="text-gray-600 text-sm">
                                Our dedicated code experts verify adherence to all applicable building codes (IBC, IRC, CBC, ASCE 7) and material standards (AISC, ACI, NDS, SDPWS), ensuring full compliance with local state ordinances.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="bg-white p-8 rounded-sm shadow-lg border border-gray-100 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center border-4 border-white shadow-sm group-hover:bg-purple-600 transition-colors">
                                <FileCheck className="text-purple-600 w-8 h-8 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-primary">4. Ready for Seal</h3>
                            <p className="text-gray-600 text-sm">
                                We deliver 100% code-compliant, stamp-ready drawing sets. As an India-based firm, we don't stamp directly but can coordinate with our network of licensed US partners for final sealing.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. WHY IT MATTERS */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-bold text-primary">Why Our QA Matters</h2>
                            <div className="space-y-4">
                                <div className="flex gap-4 p-4 bg-white rounded-sm shadow-sm">
                                    <AlertCircle className="text-red-500 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-primary">Reduced RFIs</h4>
                                        <p className="text-sm text-gray-600">Clear, error-free drawings mean fewer questions from the field and fewer delays during construction.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 bg-white rounded-sm shadow-sm">
                                    <AlertCircle className="text-red-500 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-primary">Cost Savings</h4>
                                        <p className="text-sm text-gray-600">Catching conflicts during design is virtually free; fixing them during construction can be costly.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 bg-white rounded-sm shadow-sm">
                                    <AlertCircle className="text-red-500 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-primary">Permit Velocity</h4>
                                        <p className="text-sm text-gray-600">Our thorough reviews result in fewer plan check comments from the city, getting you your permit faster.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-[500px] w-full bg-primary rounded-sm overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/blueprint-grid.png')]"></div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 space-y-6">
                                <ShieldCheck size={80} className="text-accent-orange" />
                                <h3 className="text-3xl font-bold text-white">We Stand Behind Our Work</h3>
                                <p className="text-gray-300 max-w-md">
                                    Our commitment to quality is not just a promise; it's our liability and our legacy.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA */}
            <section className="py-20 bg-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Build with Confidence</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
                        Partner with a firm that prioritizes the safety and success of your project above all else.
                    </p>
                    <Link href="/contact">
                        <Button className="bg-accent-orange hover:bg-orange-600 text-white font-bold uppercase tracking-widest px-8 py-4 shadow-md flex items-center gap-2 mx-auto">
                            Start Your Project <ArrowRight size={18} />
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
