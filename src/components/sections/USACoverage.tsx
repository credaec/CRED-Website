"use client";

import { USAMap } from "@/components/ui/USAMap";
import { BadgeCheck, Globe2, Map } from "lucide-react";

export function USACoverage() {
    return (
        <section className="py-24 bg-slate-950 text-white overflow-hidden relative border-t border-slate-900">

            {/* Technical Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>

            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-orange/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Text Content */}
                    <div className="lg:w-1/3 space-y-8">
                        <div>
                            <span className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-4 block">Nationwide Reach</span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">
                                Serving All <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">50 States.</span>
                            </h2>
                            <p className="text-slate-300 text-lg leading-relaxed border-l-2 border-slate-700 pl-6">
                                Credence delivers code-compliant engineering solutions across the entire United States. From seismic retrofits in California to high-rise structures in New York, our reach is truly nationwide.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-accent-orange/40 transition-colors group">
                                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 mt-1 group-hover:text-blue-300 transition-colors">
                                    <BadgeCheck size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white mb-1">50-State Capabilities</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">We hold active licenses and partnerships to ensure seamless project delivery in every jurisdiction.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-accent-orange/40 transition-colors group">
                                <div className="p-2 bg-accent-orange/20 rounded-lg text-accent-orange mt-1 group-hover:text-amber-300 transition-colors">
                                    <Globe2 size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white mb-1">Remote Collaboration</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">Our advanced digital workflows allow us to integrate with your team as if we were in the office next door.</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 flex gap-12 text-sm font-mono text-slate-500 border-t border-white/5">
                            <div>
                                <span className="block text-3xl font-bold text-white mb-1">50+</span>
                                <span>Projects Delivered</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-bold text-white mb-1">50</span>
                                <span>States Covered</span>
                            </div>
                        </div>
                    </div>

                    {/* Map Component */}
                    <div className="lg:w-2/3 w-full">
                        <USAMap />
                    </div>

                </div>
            </div>
        </section>
    );
}
