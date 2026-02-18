"use client";

import { ArrowRight, Lightbulb, Compass, HardHat, Target, Zap, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";

export function CredenceProcess() {
    return (
        <section className="py-24 bg-glossy text-white overflow-hidden relative" id="our-process">
            {/* Dark Background with Orange Gradient & Glow */}
            <div className="absolute inset-0 z-0 bg-glossy">

                {/* Subtle Orange Glow for Premium Feel */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-orange/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>

                <img
                    src="/images/usa-structural-framing-plans.png"
                    alt="USA Structural Framing Plans"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen pointer-events-none"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT COLUMN: Text & CTA */}
                    <div className="text-left">
                        <Reveal>
                            <span className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4 block">
                                The Methodology
                            </span>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight text-white">
                                Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Certainty.</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <p className="text-blue-100 text-lg leading-relaxed font-light mb-8 max-w-xl">
                                We don't just calculate loads; we eliminate risk. Our proprietary workflow bridges the gap between architectural ambition and construction reality.
                            </p>
                        </Reveal>
                        <Reveal delay={0.3}>
                            <Button asChild size="lg" className="h-14 px-10 bg-accent-orange hover:bg-white hover:text-primary-dark text-white font-bold tracking-widest uppercase rounded-sm shadow-lg shadow-orange-900/20 transition-all duration-300 group whitespace-nowrap">
                                <Link href="/expertise/structural/methodology">
                                    Explore The Workflow <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform inline-block" />
                                </Link>
                            </Button>
                        </Reveal>
                    </div>

                    {/* RIGHT COLUMN: Stacked Cards */}
                    <div className="space-y-6">
                        {/* Step 1: Definition */}
                        <Reveal delay={0.2} width="100%">
                            <div className="group relative bg-white/[0.03] backdrop-blur-md hover:bg-white/[0.07] border border-white/10 hover:border-accent-orange/50 p-8 rounded-xl transition-all duration-500 overflow-hidden shadow-2xl flex items-start gap-6">
                                <div className="absolute top-0 right-0 p-4 opacity-[0.05] font-black text-6xl text-white select-none group-hover:opacity-[0.1] transition-opacity">01</div>
                                <div className="w-12 h-12 bg-primary/50 rounded-lg flex items-center justify-center border border-white/10 text-accent-orange group-hover:bg-accent-orange group-hover:text-white transition-all duration-500 shadow-inner shrink-0 relative z-10">
                                    <Target className="w-6 h-6" />
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-white mb-2">Strategic Definition</h3>
                                    <p className="text-blue-200 text-sm leading-relaxed">
                                        We interrogate the design early, identifying critical constraints and opportunities before a single beam is modeled.
                                    </p>
                                </div>
                            </div>
                        </Reveal>

                        {/* Step 2: Optimization */}
                        <Reveal delay={0.3} width="100%">
                            <div className="group relative bg-white/[0.03] backdrop-blur-md hover:bg-white/[0.07] border border-white/10 hover:border-accent-orange/50 p-8 rounded-xl transition-all duration-500 overflow-hidden shadow-2xl flex items-start gap-6">
                                <div className="absolute top-0 right-0 p-4 opacity-[0.05] font-black text-6xl text-white select-none group-hover:opacity-[0.1] transition-opacity">02</div>
                                <div className="w-12 h-12 bg-primary/50 rounded-lg flex items-center justify-center border border-white/10 text-accent-orange group-hover:bg-accent-orange group-hover:text-white transition-all duration-500 shadow-inner shrink-0 relative z-10">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-white mb-2">Technical Optimization</h3>
                                    <p className="text-blue-200 text-sm leading-relaxed">
                                        Advanced FEA and BIM integration allow us to optimize load paths, reducing waste while maintaining strict architectural fidelity.
                                    </p>
                                </div>
                            </div>
                        </Reveal>

                        {/* Step 3: Execution */}
                        <Reveal delay={0.4} width="100%">
                            <div className="group relative bg-white/[0.03] backdrop-blur-md hover:bg-white/[0.07] border border-white/10 hover:border-accent-orange/50 p-8 rounded-xl transition-all duration-500 overflow-hidden shadow-2xl flex items-start gap-6">
                                <div className="absolute top-0 right-0 p-4 opacity-[0.05] font-black text-6xl text-white select-none group-hover:opacity-[0.1] transition-opacity">03</div>
                                <div className="w-12 h-12 bg-primary/50 rounded-lg flex items-center justify-center border border-white/10 text-accent-orange group-hover:bg-accent-orange group-hover:text-white transition-all duration-500 shadow-inner shrink-0 relative z-10">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-white mb-2">Field Resolution</h3>
                                    <p className="text-blue-200 text-sm leading-relaxed">
                                        We remain deeply engaged through construction, solving field challenges in real-time to protect your schedule and budget.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                </div>
            </div>
        </section>
    );
}
