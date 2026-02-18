"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check, Star, Zap, DollarSign, Award, Users } from "lucide-react";
import Link from "next/link";

export default function WhyCredence() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[60vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
                    <Image
                        src="/images/why-credence-hero.png"
                        alt="Why Credence AEC"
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
                                Proven Results • Trusted Partners
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] text-balance">
                            The Competitive <br />
                            <span className="text-accent-orange">Advantage You Need</span>
                        </h1>

                        <p className="text-lg text-gray-300 max-w-2xl leading-relaxed font-light pl-1">
                            Choose a partner that understands the business of construction, not just the science of engineering.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. THE CREDENCE DIFFERENCE */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary">Why Business Leaders Choose Us</h2>
                        <p className="text-gray-600 text-lg">We deliver more than just drawings; we deliver peace of mind and profitability.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Benefit 1 */}
                        <div className="p-8 border border-gray-100 rounded-sm shadow-lg hover:shadow-xl transition-all group hover:-translate-y-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-blue-50 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <Zap size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Speed to Market</h3>
                            </div>
                            <p className="text-gray-600">
                                Our 24/7 global workflow accelerates design timelines by up to 50%, allowing you to break ground sooner and start generating revenue faster.
                            </p>
                        </div>

                        {/* Benefit 2 */}
                        <div className="p-8 border border-gray-100 rounded-sm shadow-lg hover:shadow-xl transition-all group hover:-translate-y-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-green-50 rounded-full text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    <DollarSign size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Value Engineering</h3>
                            </div>
                            <p className="text-gray-600">
                                We don't just design to code; we design for cost. Our engineers actively look for ways to reduce material usage without compromising safety.
                            </p>
                        </div>

                        {/* Benefit 3 */}
                        <div className="p-8 border border-gray-100 rounded-sm shadow-lg hover:shadow-xl transition-all group hover:-translate-y-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-purple-50 rounded-full text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                    <Award size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Technical Excellence</h3>
                            </div>
                            <p className="text-gray-600">
                                With a team led by licensed P.E.s and seasoned architects, we bring decades of complex problem-solving experience to your project.
                            </p>
                        </div>

                        {/* Benefit 4 */}
                        <div className="p-8 border border-gray-100 rounded-sm shadow-lg hover:shadow-xl transition-all group hover:-translate-y-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-orange-50 rounded-full text-accent-orange group-hover:bg-accent-orange group-hover:text-white transition-colors">
                                    <Users size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Client-Centric</h3>
                            </div>
                            <p className="text-gray-600">
                                You are never just a project number. We assign a dedicated project manager to ensure communication is clear, consistent, and proactive.
                            </p>
                        </div>

                        {/* Benefit 5 */}
                        <div className="p-8 border border-gray-100 rounded-sm shadow-lg hover:shadow-xl transition-all group hover:-translate-y-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-red-50 rounded-full text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                    <Check size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-primary">One-Stop Shop</h3>
                            </div>
                            <p className="text-gray-600">
                                Seamlessly integrate Architecture, Structural, and MEP. dealing with one firm reduces coordination errors and simplifies your contract.
                            </p>
                        </div>

                        {/* Benefit 6 */}
                        <div className="p-8 border border-gray-100 rounded-sm shadow-lg hover:shadow-xl transition-all group hover:-translate-y-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-teal-50 rounded-full text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                                    <Star size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Reputation</h3>
                            </div>
                            <p className="text-gray-600">
                                90% of our business comes from repeat clients and referrals. We build long-term relationships based on trust and performance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. STATS BANNER */}
            <section className="py-20 bg-primary text-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
                        <div className="p-4">
                            <h3 className="text-4xl md:text-5xl font-bold text-accent-orange mb-2">96%</h3>
                            <p className="text-sm tracking-widest uppercase">Accuracy Rate</p>
                        </div>
                        <div className="p-4">
                            <h3 className="text-4xl md:text-5xl font-bold text-accent-orange mb-2">25-30%</h3>
                            <p className="text-sm tracking-widest uppercase">Avg. Cost Optimization</p>
                        </div>
                        <div className="p-4">
                            <h3 className="text-4xl md:text-5xl font-bold text-accent-orange mb-2">50+</h3>
                            <p className="text-sm tracking-widest uppercase">USA States Serving Capabilities</p>
                        </div>
                        <div className="p-4">
                            <h3 className="text-4xl md:text-5xl font-bold text-accent-orange mb-2">24/7</h3>
                            <p className="text-sm tracking-widest uppercase">Production Cycle</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA */}
            <section className="py-24 bg-gray-50 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Let's Discuss Your Next Project</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
                        See for yourself why Credence AEC is the preferred partner for leading developers and architects.
                    </p>
                    <Link href="/contact">
                        <Button className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest px-10 py-6 text-lg shadow-xl">
                            Schedule a Consultation
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
