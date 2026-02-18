"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, Users, Award, Target, Lightbulb, Compass, Globe, TrendingUp, CheckCircle, Trophy, ArrowRight, Building2, DraftingCompass, BookOpen, Layers, FileCheck, ClipboardCheck, HeartHandshake, CheckCircle2, Leaf, Cpu, ShieldCheck, Zap, FileCheck2 } from "lucide-react";
import { companyInfo, team, pillars } from "@/lib/data";
import LeadershipCard from "@/components/ui/LeadershipCard";

// Icon mapping helper
const iconMap: Record<string, React.ReactNode> = {
    "DraftingCompass": <DraftingCompass size={28} />,
    "BookOpen": <BookOpen size={28} />,
    "Layers": <Layers size={28} />,
    "Users": <Users size={28} />,
    "FileCheck": <FileCheck size={28} />,
    "ClipboardCheck": <ClipboardCheck size={28} />,
    "HeartHandshake": <HeartHandshake size={28} />
};

export default function AboutPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION - UNIFIED */}
            <section className="relative w-full min-h-[75vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-primary/80 to-primary/40 z-10" />
                    <Image
                        src="/images/company-overview-hero.png" // Using one of the existing hero images
                        alt="Credence AEC About Us"
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20">
                    <div className="max-w-4xl space-y-8 animate-fade-in-up">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                            <span className="w-2 h-2 rounded-full bg-accent-orange animate-pulse"></span>
                            <span className="text-xs font-bold text-white tracking-[0.2em] uppercase">Who We Are</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                            Engineering the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-400">
                                Global Future
                            </span>
                        </h1>

                        <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-1 border-l-4 border-accent-orange">
                            In an industry demanding precision and speed, Credence AEC Innovations stands as the convergence point of architectural ambition and engineering reality. We leverage advanced integrated design methodologies and deep regulatory expertise to deliver conflict-free, code-compliant solutions that streamline construction and maximize asset value.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. COMPANY OVERVIEW - CONDENSED */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <div className="space-y-4">
                                <h4 className="text-accent-orange font-bold tracking-widest uppercase text-sm">Our Story</h4>
                                <h2 className="text-4xl font-bold text-primary leading-tight">
                                    Combined Two Decades of <br />
                                    Uncompromising Quality
                                </h2>
                            </div>

                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    Credence AEC Innovations began its journey in 2022, when founders Gaurav and Dhiraj established VSCE with a focused vision to deliver reliable structural engineering solutions for residential and renovation projects across the United States. Through dedication, continuous learning, and a client-first approach, our expertise quickly expanded across multiple states and diverse project types.
                                </p>
                                <p>
                                    With the addition of Yogesh and Carlos in 2024, our capabilities strengthened, opening opportunities in Architectural and MEP design. By 2025, we evolved into a multidisciplinary AEC partner delivering integrated Architecture, Structural, and MEP solutions. Today, we proudly serve projects in 25+ U.S. states, with the capability to support projects across all states in USA and global markets, driven by precision, collaboration, and long-term client trust.
                                </p>
                            </div>

                            {/* Updated Statistics Grid - 2x2 Layout */}
                            <div className="grid grid-cols-2 gap-x-12 gap-y-10 border-t border-gray-100 pt-8">
                                <div>
                                    <h3 className="text-4xl font-bold text-primary mb-1">20+</h3>
                                    <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">Years Combined Experience</p>
                                </div>
                                <div>
                                    <h3 className="text-4xl font-bold text-primary mb-1">1500+</h3>
                                    <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">Projects Delivered</p>
                                </div>
                                <div>
                                    <h3 className="text-4xl font-bold text-primary mb-1">25+</h3>
                                    <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">States Covered</p>
                                </div>
                                <div>
                                    <h3 className="text-4xl font-bold text-primary mb-1">Global</h3>
                                    <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">Nationwide & International</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/founders-office-v5.jpg"
                                    alt="Credence AEC Founders"
                                    fill
                                    quality={100}
                                    className="object-cover saturate-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <div className="bg-white/95 backdrop-blur-md p-6 rounded-lg shadow-lg">
                                        <p className="text-primary font-medium italic text-lg">
                                            "We don't just build structures; we build trust through transparency and precision."
                                        </p>
                                    </div>
                                </div>
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -z-10 top-[-20px] right-[-20px] w-full h-full border-2 border-accent-orange rounded-2xl"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. VISION & MISSION - EXPERT REDESIGN (Blue Theme) */}
            <section className="py-24 bg-glossy relative overflow-hidden">
                {/* Subtle Background Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-xs">Driven By Purpose</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-6 tracking-tight">Our North Star</h2>
                        <p className="text-blue-100 text-lg font-light leading-relaxed">
                            The principles that guide every decision we make, every line we draw, and every structure we engineer.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">

                        {/* Vision Card */}
                        <div className="group bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-blue-600 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                                <Lightbulb size={120} />
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                                        <Lightbulb size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
                                </div>

                                <p className="text-slate-700 text-lg leading-relaxed mb-8 font-medium">
                                    "To redefine the built environment by integrating advanced structural analysis with architectural intent, ensuring every project is a masterpiece of efficiency and safety."
                                </p>

                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <Globe className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
                                        <div>
                                            <span className="font-bold text-slate-900 block text-sm">Value Engineering First</span>
                                            <span className="text-sm text-slate-600">Optimizing structural systems to reduce material waste and construction costs without compromising integrity.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Leaf className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
                                        <div>
                                            <span className="font-bold text-slate-900 block text-sm">Design for Constructability</span>
                                            <span className="text-sm text-slate-600">Creating details that work on site, not just on paper, minimizing RFIs and change orders.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Cpu className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
                                        <div>
                                            <span className="font-bold text-slate-900 block text-sm">Integrated Project Delivery</span>
                                            <span className="text-sm text-slate-600">Leveraging BIM to coordinate MEP, Structure, and Architecture in a unified digital environment.</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Mission Card */}
                        <div className="group bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-accent-orange relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                                <Target size={120} />
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 bg-orange-50 text-accent-orange rounded-lg">
                                        <Target size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
                                </div>

                                <p className="text-slate-700 text-lg leading-relaxed mb-8 font-medium">
                                    "To empower our clients with fail-safe, code-compliant engineering solutions that streamline construction timelines and maximize asset value."
                                </p>

                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <ShieldCheck className="w-5 h-5 text-accent-orange shrink-0 mt-1" />
                                        <div>
                                            <span className="font-bold text-slate-900 block text-sm">Conflict Free Coordination</span>
                                            <span className="text-sm text-slate-600">Zero-clash guarantee through advanced 3D coordination across all disciplines.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Zap className="w-5 h-5 text-accent-orange shrink-0 mt-1" />
                                        <div>
                                            <span className="font-bold text-slate-900 block text-sm">Rapid Turnaround</span>
                                            <span className="text-sm text-slate-600">Meeting aggressive deadlines with precision, ensuring your project stays on critical path.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <FileCheck2 className="w-5 h-5 text-accent-orange shrink-0 mt-1" />
                                        <div>
                                            <span className="font-bold text-slate-900 block text-sm">Code Assurance & Compliance</span>
                                            <span className="text-sm text-slate-600">100% compliance with IBC, IRC, ACI, AISC, and local state ordinances.</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* 3.5. OUR CORE PILLARS - DETAILED */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-primary mt-3 mb-6">Our Core Pillars</h2>
                        <p className="text-gray-600 text-lg">The seven foundational principles that define our commitment to excellence and client success.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {pillars.map((pillar, index) => (
                            <div key={index} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl hover:border-accent-orange/30 transition-all duration-300 group">
                                <div className="w-14 h-14 bg-white text-accent-orange rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-accent-orange group-hover:text-white transition-colors duration-300">
                                    {iconMap[pillar.icon] || <CheckCircle size={28} />}
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-accent-orange transition-colors">
                                    {pillar.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. LEADERSHIP TEAM - FLIP CARDS (Blue Theme) */}
            <section id="leadership" className="py-24 bg-glossy relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 opacity-5 w-1/3 aspect-square pointer-events-none">
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#FF6B00" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.9C87.4,-34.7,90.1,-20.4,87.6,-6.8C85.1,6.8,77.4,19.7,68.4,31C59.4,42.3,49.1,51.9,37.8,60.1C26.5,68.3,14.2,75.1,0.9,73.5C-12.4,71.9,-23.7,61.9,-34.3,53.2C-44.9,44.5,-54.8,37.1,-63.3,27.3C-71.8,17.5,-79,5.3,-78.3,-6.5C-77.5,-18.3,-68.8,-29.7,-59.1,-39.7C-49.4,-49.7,-38.7,-58.3,-27,-66.1C-15.3,-73.9,-2.6,-80.9,9.5,-79.8C21.6,-78.7,40.8,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
                    </svg>
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Leadership Team</h2>
                        <div className="w-24 h-1.5 bg-accent-orange mx-auto mb-8 rounded-full"></div>
                        <p className="text-blue-100 text-xl font-light">
                            Meet the visionaries guiding Credence AEC Innovations. Hover over each member to learn more about their expertise.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <LeadershipCard
                                key={index}
                                name={member.name}
                                role={member.role}
                                image={member.image}
                                details={member.details}
                                licenses={member.licenses}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. CTA SECTION - FINAL (White Theme) */}
            <section className="py-24 bg-white text-center border-t border-gray-100">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-8 text-primary">Ready to Start Your Project?</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                        Our team is ready to deliver precision engineering solutions tailored to your needs.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                            Contact Us Today
                        </Button>
                    </Link>
                </div>
            </section>

        </div >
    );
}
