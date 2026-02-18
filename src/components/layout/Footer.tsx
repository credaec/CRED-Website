"use client";

import Link from "next/link";
import { companyInfo } from "@/lib/data";
import { MapPin, Phone, Mail, Award, ShieldCheck, CheckCircle } from "lucide-react";

export function Footer() {
    const [usaPhone, indiaPhone] = companyInfo.phone.split("|").map(p => p.trim());

    return (
        <footer className="bg-white text-slate-900 pt-24 pb-12 border-t-8 border-accent-orange font-body relative overflow-hidden isolate">

            {/* Background Texture - Kept subtle for light theme */}
            <div className="absolute inset-0 z-[-1] opacity-50">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                {/* Light Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>

                {/* Decorative accents - Uniform Blue Theme */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-orange/5 rounded-full blur-[100px] mix-blend-multiply pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] mix-blend-multiply pointer-events-none"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-20 border-b border-slate-200 pb-12">

                    {/* 1. Branding - Strong Brand Presence */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="font-heading font-black text-xl tracking-tight text-primary uppercase mb-6">CREDENCE AEC INNOVATIONS</h2>
                            <p className="text-slate-600 text-base font-light leading-relaxed">
                                Leading the AEC industry with cutting-edge structural, architectural, and MEP solutions. We combine technical expertise with innovation to deliver code-compliant, optimized, and sustainable designs for the modern built environment.
                            </p>
                        </div>
                    </div>

                    {/* 2. Services */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-accent-orange">Expertise</h3>
                        <ul className="space-y-3 text-base font-light text-slate-600">
                            <li><Link href="/expertise/structural" className="hover:text-accent-orange transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-accent-orange transition-colors"></span> Structural Engineering</Link></li>
                            <li><Link href="/expertise/architectural" className="hover:text-accent-orange transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-accent-orange transition-colors"></span> Architectural Design</Link></li>
                            <li><Link href="/expertise/mep" className="hover:text-accent-orange transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-accent-orange transition-colors"></span> MEP Engineering</Link></li>
                            <li><Link href="/expertise/bim" className="hover:text-accent-orange transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-accent-orange transition-colors"></span> BIM & Digital Engineering</Link></li>
                            <li><Link href="/expertise/cd" className="hover:text-accent-orange transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-accent-orange transition-colors"></span> Construction Documentation</Link></li>
                        </ul>
                    </div>

                    {/* 3. Company */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-accent-orange">Company</h3>
                        <ul className="space-y-3 text-base font-light text-slate-600">
                            <li><Link href="/about" className="hover:text-accent-orange transition-colors">About</Link></li>
                            <li><Link href="/expertise" className="hover:text-accent-orange transition-colors">Our Expertise</Link></li>
                            <li><Link href="/projects" className="hover:text-accent-orange transition-colors">Portfolio</Link></li>
                            {/* <li><Link href="/learning-center" className="hover:text-accent-orange transition-colors">Learning Center</Link></li> */}
                            <li><Link href="/training" className="hover:text-accent-orange transition-colors">Training</Link></li>
                            <li><Link href="/contact" className="hover:text-accent-orange transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* 4. Contact Details */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-accent-orange">Get in Touch</h3>
                        <ul className="space-y-4 text-base font-light text-slate-600">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-accent-orange shrink-0 mt-1" />
                                <span className="leading-relaxed">{companyInfo.headOffice}</span>
                            </li>
                            <li className="flex flex-col gap-2">
                                <div className="flex items-center gap-3">
                                    <Phone size={20} className="text-accent-orange shrink-0" />
                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone Support</span>
                                </div>
                                <div className="pl-8 flex flex-col gap-1">
                                    <a href="tel:+17372283270" className="font-medium text-slate-700 hover:text-accent-orange transition-colors whitespace-nowrap">{usaPhone}</a>
                                    <a href="tel:+919558750426" className="font-medium text-slate-700 hover:text-accent-orange transition-colors whitespace-nowrap">{indiaPhone}</a>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-accent-orange shrink-0" />
                                <a href={`mailto:${companyInfo.email}`} className="font-medium hover:text-accent-orange transition-colors">{companyInfo.email}</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 font-medium">
                    <p>&copy; {new Date().getFullYear()} Credence AEC Innovations. All rights reserved.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-accent-orange transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-accent-orange transition-colors">Terms of Service</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
