"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Book, AlertTriangle, Check, Calendar } from "lucide-react";

export default function CodeUpdatesPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full py-20 bg-primary overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <div className="flex flex-col items-center">
                        <Link href="/learning-center" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors text-sm font-bold uppercase tracking-widest">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Learning Center
                        </Link>
                        <div className="w-16 h-16 bg-accent-orange/10 rounded-2xl flex items-center justify-center text-accent-orange mb-6">
                            <Book size={32} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                            US Building Code <span className="text-accent-orange">Updates</span>
                        </h1>
                        <p className="text-lg text-gray-300 max-w-2xl font-light leading-relaxed">
                            Stay compliant. A curated timeline of major changes to the IBC, IRC, ASCE 7, and ACI 318 standards.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. UPDATES TIMELINE */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 max-w-4xl">

                    {/* UPDATE 1: IBC 2021 */}
                    <div className="relative pl-12 pb-16 border-l-2 border-gray-200 last:border-0 last:pb-0">
                        {/* Timeline Dot */}
                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent-orange ring-4 ring-white"></div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <h3 className="text-2xl font-bold text-primary">IBC 2021 Adoption</h3>
                                <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-wide">
                                    <Calendar size={14} /> Effective Jan 1, 2023 (Various States)
                                </div>
                            </div>

                            <p className="text-gray-600 mb-6 leading-relaxed">
                                The 2021 International Building Code (IBC) introduces significant changes regarding mass timber construction, allowing for taller wood buildings (Type IV).
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                                    <h4 className="font-bold text-lg text-yellow-800 mb-2 flex items-center gap-2">
                                        <AlertTriangle size={18} /> Major Change
                                    </h4>
                                    <p className="text-sm text-yellow-800/80">
                                        Introduction of three new construction types (IV-A, IV-B, IV-C) allowing timber structures up to 18 stories.
                                    </p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                                    <h4 className="font-bold text-lg text-green-800 mb-2 flex items-center gap-2">
                                        <Check size={18} /> Action Required
                                    </h4>
                                    <p className="text-sm text-green-800/80">
                                        Update standard fire-rating details for connections in mass timber projects.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* UPDATE 2: ASCE 7-22 */}
                    <div className="relative pl-12 pb-16 border-l-2 border-gray-200">
                        {/* Timeline Dot */}
                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gray-300 ring-4 ring-white"></div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 opacity-90 hover:opacity-100 transition-opacity">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <h3 className="text-2xl font-bold text-primary">ASCE 7-22 Wind & Snow Loads</h3>
                                <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-wide">
                                    <Calendar size={14} /> Released Dec 2021
                                </div>
                            </div>

                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Updated environmental data for wind speeds and snow loads. This standard includes new tornado load requirements for Risk Category III and IV structures in tornado-prone regions.
                            </p>

                            <ul className="space-y-2 text-gray-600 text-sm">
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-orange shrink-0"></span>
                                    New Chapter 32 specific to Tornado Loads.
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-orange shrink-0"></span>
                                    Updated wind speed maps for the entire Continental US.
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* UPDATE 3: ACI 318-19 */}
                    <div className="relative pl-12 pb-0 border-l-2 border-transparent">
                        {/* Timeline Dot */}
                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gray-300 ring-4 ring-white"></div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 opacity-80 hover:opacity-100 transition-opacity">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <h3 className="text-2xl font-bold text-primary">ACI 318-19 Concrete</h3>
                                <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-wide">
                                    <Calendar size={14} /> Major Revision
                                </div>
                            </div>

                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Significant changes to shear strength equations for non-prestressed members. The "size effect" factor now reduces shear capacity for members without shear reinforcement.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Need Code Consultation?</h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
                        Our engineers are active members of code committees. Let us help you navigate the compliance landscape.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-10 rounded-full text-lg shadow-lg">
                            Schedule a Code Review
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
