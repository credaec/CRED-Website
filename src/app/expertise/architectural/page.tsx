"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, PenTool, Layout, Box, Monitor, Sun } from "lucide-react";

export default function ArchitecturalDesignPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[80vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent z-10" />
                    <Image
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop"
                        alt="Architectural Design Hero"
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20">
                    <div className="max-w-4xl space-y-6 animate-fade-in-up">
                        <div className="flex items-center gap-3">
                            <span className="w-12 h-1 bg-accent-orange"></span>
                            <span className="text-sm font-bold text-white tracking-[0.2em] uppercase">Creative Vision</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                            Architectural <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-400">
                                Design
                            </span>
                        </h1>

                        <p className="text-xl text-gray-200 max-w-2xl leading-relaxed font-light pl-1 border-l-4 border-accent-orange">
                            We blend aesthetics with functionality to create spaces that inspire. From initial concept to 3D visualization, we bring your dream project to life.
                        </p>

                        <div className="pt-8">
                            <Link href="/contact">
                                <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                                    Start Designing
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. OVERVIEW */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1">
                            <Image
                                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2031&auto=format&fit=crop"
                                alt="Modern Architecture"
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="space-y-8 order-1 lg:order-2">
                            <h2 className="text-4xl font-bold text-primary leading-tight">
                                Designing for <br />
                                <span className="text-accent-orange">Life & Lifestyle</span>
                            </h2>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    At Credence AEC, we believe that great architecture is not just about how a building looks, but how it makes you feel while you're in it. Our architectural team focuses on spatial flow, natural light, and the seamless integration of indoor and outdoor environments.
                                </p>
                                <p>
                                    We work closely with structural engineers from day one, ensuring that our creative concepts are constructible and budget-conscious. This integrated approach saves time and prevents costly redesigns later in the project lifecycle.
                                </p>
                            </div>

                            <ul className="space-y-4 mt-4">
                                <li className="flex items-center gap-3 text-lg font-medium text-primary">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-accent-orange"><CheckCircle size={16} /></div>
                                    Conceptual Planning
                                </li>
                                <li className="flex items-center gap-3 text-lg font-medium text-primary">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-accent-orange"><CheckCircle size={16} /></div>
                                    Photorealistic Rendering
                                </li>
                                <li className="flex items-center gap-3 text-lg font-medium text-primary">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-accent-orange"><CheckCircle size={16} /></div>
                                    Permit Documentation
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SERVICES */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent-orange font-bold tracking-widest uppercase text-sm">Our Process</span>
                        <h2 className="text-4xl font-bold text-primary mt-3 mb-6">Architectural Services</h2>
                        <p className="text-gray-600 text-lg">From sketch to permit, we handle every stage of the design process.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all flex gap-6">
                            <div className="shrink-0">
                                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                    <PenTool size={32} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-primary mb-3">Custom Home Design</h3>
                                <p className="text-gray-600 leading-relaxed mb-3">
                                    Tailored floor plans and elevations for dream homes. We design for your lifestyle, whether it's a modern farmhouse or a contemporary coastal villa.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all flex gap-6">
                            <div className="shrink-0">
                                <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                                    <Box size={32} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-primary mb-3">3D Visualization</h3>
                                <p className="text-gray-600 leading-relaxed mb-3">
                                    High-quality 3D renders and walkthroughs using Lumion and Twinmotion. See your project in realistic detail before construction begins.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all flex gap-6">
                            <div className="shrink-0">
                                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                                    <Layout size={32} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-primary mb-3">Site Planning</h3>
                                <p className="text-gray-600 leading-relaxed mb-3">
                                    Optimizing building placement for solar orientation, views, and drainage. We ensure your building works in harmony with the land.
                                </p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all flex gap-6">
                            <div className="shrink-0">
                                <div className="w-16 h-16 bg-pink-50 text-pink-600 rounded-xl flex items-center justify-center">
                                    <Monitor size={32} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-primary mb-3">BIM Architectural Modeling</h3>
                                <p className="text-gray-600 leading-relaxed mb-3">
                                    Developing rich Revit models (LOD 300-400) for better coordination with mechanical, electrical, and structural systems.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. GALLERY STRIP */}
            <section className="py-0">
                <div className="grid grid-cols-2 md:grid-cols-4 h-64 md:h-80">
                    <div className="relative group overflow-hidden">
                        <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" alt="Gallery 1" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="relative group overflow-hidden">
                        <Image src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop" alt="Gallery 2" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="relative group overflow-hidden">
                        <Image src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop" alt="Gallery 3" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="relative group overflow-hidden">
                        <Image src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop" alt="Gallery 4" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                </div>
            </section>

            {/* 5. CTA */}
            <section className="py-24 bg-primary text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-8">Ready to Visualize Your Dream?</h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Let's turn your ideas into a buildable reality. Contact our design team today.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
                            Schedule a Consultation
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
