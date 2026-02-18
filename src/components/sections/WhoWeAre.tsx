"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

import { Reveal } from "@/components/ui/Reveal";

export function WhoWeAre() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* LEFT COL: Realistic Image (The "Real People" Look) */}
                    <div className="w-full lg:w-1/2 relative">
                        <Reveal width="100%">
                            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto lg:mx-0 overflow-hidden rounded-sm shadow-2xl">
                                {/* Realistic Unsplash Image: Engineers/Architects working over plans - Service Provider Focus */}
                                <Image
                                    src="/images/about-us.png"
                                    alt="Credence AEC Team Collaborating on Designs"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                                    priority
                                />
                                {/* Subtle Overlay for depth */}
                                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
                            </div>
                        </Reveal>
                        {/* Simple Floating Badge - "USA Focused" */}
                        <div className="absolute -bottom-6 -right-6 lg:right-6 bg-primary-dark text-white p-6 rounded-sm shadow-xl max-w-[220px] hidden md:block">
                            <Reveal delay={0.4}>
                                <div>
                                    <p className="text-3xl font-bold text-accent-orange mb-1">1500+</p>
                                    <p className="text-xs uppercase tracking-widest font-medium">Successful Projects Delivered</p>
                                </div>
                            </Reveal>
                        </div>
                    </div>

                    {/* RIGHT COL: Content (Professional & Clear) */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <div>
                            <Reveal>
                                <span className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-3 block">Who We Are</span>
                            </Reveal>
                            <Reveal delay={0.1}>
                                {/* Colorful Gradient Heading matching Hero-Section impact */}
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-light to-accent-orange">
                                    Credence AEC Innovations
                                </h2>
                            </Reveal>
                        </div>

                        <Reveal delay={0.2}>
                            <h3 className="text-xl font-medium text-primary-dark border-l-4 border-accent-orange pl-4 max-w-lg">
                                USA-focused AEC design partner.
                            </h3>
                        </Reveal>

                        <div className="space-y-6 text-slate-600 leading-relaxed font-light text-lg max-w-xl">
                            <Reveal delay={0.3}>
                                <p>
                                    Your trusted partner for permit-ready architectural and structural and mep engineering solutions. We deliver precision, speed, and full compliance for projects across the USA.
                                </p>
                            </Reveal>
                        </div>

                        {/* Quick Highlights Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                            {[
                                "USA Code-Compliant Deliverables",
                                "Structural + Architectural + MEP",
                                "BIM-Enabled Production",
                                "Permit-Ready & Quality Reviewed"
                            ].map((item, i) => (
                                <Reveal key={i} delay={0.5 + i * 0.1}>
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                                        <span className="text-primary-dark font-medium text-sm">{item}</span>
                                    </div>
                                </Reveal>
                            ))}
                        </div>

                        <div className="pt-6">
                            <Reveal delay={0.8}>
                                <Link href="/about">
                                    <Button size="lg" className="bg-primary-dark hover:bg-primary text-white px-8 h-14 rounded-sm transition-all flex items-center gap-3 shadow-lg shadow-blue-900/20">
                                        More About Us
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            </Reveal>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
