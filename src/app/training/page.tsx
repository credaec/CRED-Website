"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    GraduationCap,
    Briefcase,
    Users,
    CheckCircle,
    ArrowRight,
    BookOpen,
    Award,
    MonitorPlay,
    Code,
    Layers
} from "lucide-react";
import { useState } from "react";
import SyllabusDownloadForm from "@/components/forms/SyllabusDownloadForm";

export default function TrainingPage() {
    const [isSyllabusModalOpen, setIsSyllabusModalOpen] = useState(false);

    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">
            <SyllabusDownloadForm
                isOpen={isSyllabusModalOpen}
                onClose={() => setIsSyllabusModalOpen(false)}
            />

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[85vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-primary/90 z-10" />
                    <Image
                        src="https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=2070&auto=format&fit=crop"
                        alt="Engineering Training"
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20 text-center">
                    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up flex flex-col items-center">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                            <span className="p-1 bg-accent-orange rounded-full text-white">
                                <GraduationCap size={16} />
                            </span>
                            <span className="text-sm font-semibold text-white tracking-wide uppercase">Credence Academy</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                            Launch Your Career in <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-400">
                                Global AEC Design
                            </span>
                        </h1>

                        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light">
                            Bridge the gap between academic theory and industry reality. Join our intensive 3-stage program designed to transform graduates into employment-ready engineering professionals.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <Link href="#program-structure">
                                <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-8 rounded-full text-lg shadow-lg hover:shadow-orange-500/30 transition-all">
                                    Start Your Journey
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold py-6 px-8 rounded-full text-lg shadow-lg transition-all">
                                    Contact Admissions
                                </Button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10 mt-12 max-w-2xl mx-auto">
                            <div>
                                <p className="text-3xl font-bold text-white">3</p>
                                <p className="text-gray-400 text-sm uppercase tracking-wider">Month Training</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-white">3</p>
                                <p className="text-gray-400 text-sm uppercase tracking-wider">Month Internship</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-white">100%</p>
                                <p className="text-gray-400 text-sm uppercase tracking-wider">Job Assistance</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. PROGRAM STRUCTURE (THE JOURNEY) - 3 STAGE MODEL */}
            <section id="program-structure" className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">The Pathway</span>
                        <h2 className="text-4xl font-bold text-primary mt-3 mb-6">From Student to Professional</h2>
                        <p className="text-gray-600 text-lg">
                            Our structured roadmap ensures you gain the right skills at the right time. We don't just teach software; we build careers.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-0 transform -translate-y-1/2"></div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">

                            {/* Stage 1 */}
                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-300">
                                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl border-4 border-gray-50 z-20">
                                    1
                                </div>
                                <div className="mt-8 text-center">
                                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <BookOpen size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-2">Intensive Training</h3>
                                    <p className="text-accent-orange font-semibold mb-4 text-sm uppercase tracking-wide">Months 1-3</p>
                                    <p className="text-gray-600 mb-6 text-sm">
                                        Foundational learning focused on international codes, software proficiency, and soft skills.
                                    </p>
                                    <ul className="text-left space-y-3 text-sm text-gray-700 bg-gray-50 p-4 rounded-xl">
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Architectural, Structural & MEP Standards (USA/Globally)</span></li>
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Drafting/BIM: AutoCAD, Revit | Analysis: ETABS, RISA, STAAD.Pro, Tekla</span></li>
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Real-world Structural Design Challenges & Constructability Analysis</span></li>
                                    </ul>
                                </div>
                            </div>

                            {/* Stage 2 */}
                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-300">
                                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl border-4 border-gray-50 z-20">
                                    2
                                </div>
                                <div className="mt-8 text-center">
                                    <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <Users size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-2">Paid Internship</h3>
                                    <p className="text-accent-orange font-semibold mb-4 text-sm uppercase tracking-wide">Months 4-6</p>
                                    <p className="text-gray-600 mb-6 text-sm">
                                        Apply your skills on real-world projects under the mentorship of seasoned professionals.
                                    </p>
                                    <ul className="text-left space-y-3 text-sm text-gray-700 bg-gray-50 p-4 rounded-xl">
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Work on live international projects under strict deadlines and quality standards</span></li>
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>One-on-one mentorship from Senior Engineers & Architects with 10+ years experience</span></li>
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Earn a performance-based stipend while building a professional portfolio</span></li>
                                    </ul>
                                </div>
                            </div>

                            {/* Stage 3 */}
                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-accent-orange/20 relative group hover:-translate-y-2 transition-transform duration-300 ring-1 ring-accent-orange/20">
                                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-accent-orange text-white rounded-full flex items-center justify-center font-bold text-xl border-4 border-gray-50 z-20">
                                    3
                                </div>
                                <div className="mt-8 text-center">
                                    <div className="w-16 h-16 bg-orange-50 text-accent-orange rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <Briefcase size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-2">Employment</h3>
                                    <p className="text-accent-orange font-semibold mb-4 text-sm uppercase tracking-wide">Month 7+</p>
                                    <p className="text-gray-600 mb-6 text-sm">
                                        Successful graduates are integrated into our team as full-time employees or placed with partners.
                                    </p>
                                    <ul className="text-left space-y-3 text-sm text-gray-700 bg-gray-50 p-4 rounded-xl">
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Guaranteed full-time offer for top performers with competitive market salary</span></li>
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Fast-track career growth into specialized roles like BIM Coordinator or Structural Analyst</span></li>
                                        <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" /> <span>Opportunity to work alongside expert teams on landmark global infrastructure projects</span></li>
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* 3. CURRICULUM DEEP DIVE (Blue) */}
            <section className="py-24 bg-primary text-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="md:w-1/2 relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2070&auto=format&fit=crop"
                                alt="Students learning"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-8">
                                <div className="text-white">
                                    <div className="flex items-center gap-2 mb-2 text-accent-orange">
                                        <Award size={20} />
                                        <span className="font-bold uppercase tracking-wider text-sm">Industry Recognized</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Certification of Completion</h3>
                                    <p className="text-blue-100 mt-2">Earn a credential that validates your expertise in global AEC workflows.</p>
                                </div>
                            </div>
                        </div>

                        <div className="md:w-1/2 space-y-8">
                            <div>
                                <h2 className="text-4xl font-bold text-white mb-6">What You Will Master</h2>
                                <p className="text-blue-100 text-lg">
                                    To work on international projects, you need more than just basic tool knowledge. Our curriculum focuses on the "Why" and "How" of modern engineering.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-blue-100/10 text-blue-200 rounded-lg flex items-center justify-center shrink-0 mt-1 border border-white/10">
                                        <MonitorPlay size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white mb-2">Advanced Software Suite</h4>
                                        <p className="text-blue-100">
                                            <strong>Drafting/BIM:</strong> AutoCAD, Revit, BIM360, Navisworks. <br />
                                            <strong>Engineering:</strong> ETABS, STAAD.Pro, RISA, Enercalc, Forte, Tekla, and other industry-standard tools.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-green-100/10 text-green-200 rounded-lg flex items-center justify-center shrink-0 mt-1 border border-white/10">
                                        <Code size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white mb-2">International Codes & Standards</h4>
                                        <p className="text-blue-100">
                                            Master global building codes including IBC, IRC, CBC, AISC, ACI, NDS, SDPWS, and other key US/International standards for compliance and constructability.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-purple-100/10 text-purple-200 rounded-lg flex items-center justify-center shrink-0 mt-1 border border-white/10">
                                        <Layers size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white mb-2">BIM Methodologies</h4>
                                        <p className="text-blue-100">Move beyond 2D drafting. Master the collaborative BIM workflow, LOD (Level of Development) concepts, and interdisciplinary coordination.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <Button
                                    onClick={() => setIsSyllabusModalOpen(true)}
                                    className="bg-accent-orange text-white hover:bg-orange-600 px-8 py-6 rounded-lg text-lg font-bold shadow-lg hover:shadow-orange-500/30 transition-all"
                                >
                                    Download Detailed Syllabus <ArrowRight className="ml-2" size={18} />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. WHY UPSKILL (BENEFITS) - White */}
            <section className="py-24 bg-white text-primary">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div>
                            <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">Philosophy</span>
                            <h2 className="text-4xl font-bold mt-3 mb-6">Bridging the Gap</h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                Traditional education provides the foundation, but the industry demands specialization. We bridge that gap by simulating a real office environment from Day 1.
                            </p>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Our trainers are not just teachers; they are practicing architects and engineers who bring current market challenges into the classroom.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-xl font-bold text-primary mb-2">Real Projects</h3>
                                <p className="text-gray-600 text-sm">Work on actual discontinued US/UK projects to understand scale and complexity.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-xl font-bold text-primary mb-2">Code Compliance</h3>
                                <p className="text-gray-600 text-sm">Strict adherence to international building codes ensures your work is globally relevant.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-xl font-bold text-primary mb-2">Soft Skills</h3>
                                <p className="text-gray-600 text-sm">Communication, time management, and professional email etiquette are part of the curriculum.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm">
                                <h3 className="text-xl font-bold text-primary mb-2">Placement</h3>
                                <p className="text-gray-600 text-sm">Direct entry into our production team or referral to our network of partner firms.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. CTA SECTION - Blue */}
            <section className="py-24 bg-primary relative overflow-hidden text-white">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h2 className="text-5xl font-bold text-white mb-6">Ready to Accelerate Your Career?</h2>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                        Don't just graduate—become industry-ready. Apply for the next cohort of Credence Academy today.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-8 px-12 rounded-full text-xl shadow-2xl hover:scale-105 transition-transform">
                            Apply for Training
                        </Button>
                    </Link>
                    <p className="mt-6 text-sm text-blue-200">Limited seats available per batch to ensure personalized attention.</p>
                </div>
            </section>

        </div>
    );
}
