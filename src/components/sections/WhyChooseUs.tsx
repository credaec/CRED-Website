"use client";

import {
    DraftingCompass,
    BookOpen,
    Layers,
    Users,
    FileCheck,
    ClipboardCheck,
    HeartHandshake,
    ArrowRight,
    CheckCircle
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { pillars } from "@/lib/data";

export function WhyChooseUs() {
    return (
        <section className="py-24 relative overflow-hidden bg-glossy border-y border-primary isolate">
            {/* DEFINITIVE BACKGROUND: Texture must be visible */}
            <div className="absolute inset-0 z-[-1]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                <Image
                    src="/images/blueprints_and_stamps.png"
                    alt="Engineering Background"
                    fill
                    className="object-cover object-center opacity-[0.15] mix-blend-overlay grayscale"
                    priority
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/50 via-transparent to-primary-dark/80"></div>

                {/* Decorative accents */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-orange/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">

                    {/* LEFT COLUMN: Our Story (Sticky) */}
                    <div className="lg:w-5/12">
                        <div className="sticky top-32">
                            <Reveal>
                                <div className="inline-flex items-center gap-3 mb-6">
                                    <div className="w-12 h-[2px] bg-accent-orange"></div>
                                    <span className="text-sm font-bold text-accent-orange tracking-widest uppercase">Our Story</span>
                                </div>
                            </Reveal>
                            <Reveal delay={0.1}>
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-8">
                                    Purpose Driven <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Engineering.</span>
                                </h2>
                            </Reveal>

                            <Reveal delay={0.2}>
                                <p className="text-blue-100 text-lg leading-relaxed mb-8 border-l-4 border-primary-light pl-6">
                                    Delivering globally aligned engineering and design solutions with <span className="font-semibold text-white">precision</span>, <span className="font-semibold text-white">accountability</span>, and <span className="font-semibold text-white">reliability</span>.
                                </p>
                            </Reveal>

                            <Reveal delay={0.3}>
                                <div>
                                    <Link href="/about">
                                        <Button size="lg" className="bg-accent-orange text-white hover:bg-white hover:text-primary-dark px-8 h-14 rounded-sm transition-all flex items-center gap-3 shadow-lg shadow-orange-900/20 group font-bold tracking-wider uppercase">
                                            Read Our Full Story
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            </Reveal>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Why Choose Us List (Simplified Grid) */}
                    <div className="lg:w-7/12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {pillars.map((item, i) => (
                                <Reveal key={i} width="100%" delay={0.1 + (i % 3) * 0.1}>
                                    <div className="bg-white/[0.03] backdrop-blur-sm p-6 rounded-xl border border-white/10 shadow-sm hover:shadow-2xl hover:bg-white/[0.05] hover:border-accent-orange/40 transition-all duration-300 group h-full flex flex-col justify-between relative overflow-hidden">

                                        <div className="flex items-start gap-4 mb-3 relative z-10">
                                            <div className="shrink-0 w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-accent-orange border border-white/10 group-hover:bg-accent-orange group-hover:text-white group-hover:border-accent-orange transition-all duration-300">
                                                {iconMap[item.icon] || <CheckCircle size={20} />}
                                            </div>
                                            <h3 className="text-lg font-bold text-white group-hover:text-accent-orange transition-colors leading-tight pt-1">
                                                {item.title}
                                            </h3>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

// Icon mapping helper
const iconMap: Record<string, React.ReactNode> = {
    "DraftingCompass": <DraftingCompass size={24} />,
    "BookOpen": <BookOpen size={24} />,
    "Layers": <Layers size={24} />,
    "Users": <Users size={24} />,
    "FileCheck": <FileCheck size={24} />,
    "ClipboardCheck": <ClipboardCheck size={24} />,
    "HeartHandshake": <HeartHandshake size={24} />
};
