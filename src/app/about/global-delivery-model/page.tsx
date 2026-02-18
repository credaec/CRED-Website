"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Clock, Globe, Zap, CheckCircle2, Workflow, Sun, Moon } from "lucide-react";
import Link from "next/link";

export default function GlobalDeliveryModel() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full min-h-[60vh] flex flex-col justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
                    <Image
                        src="/images/global-delivery-hero.png"
                        alt="Global Delivery Model"
                        fill
                        className="object-cover opacity-90"
                        priority
                        quality={100}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 pt-20">
                    <div className="max-w-4xl space-y-6 animate-fade-in-up">
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-accent-orange"></span>
                            <span className="text-xs md:text-sm font-bold text-white tracking-[0.2em] uppercase">
                                24/7 Efficiency • Seamless Integration
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] text-balance">
                            The Sun Never Sets on <br />
                            <span className="text-accent-orange">Your Project</span>
                        </h1>

                        <p className="text-lg text-gray-300 max-w-2xl leading-relaxed font-light pl-1">
                            Leveraging time zone differences to accelerate project delivery without compromising on quality or control.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. THE CONCEPT */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6 animate-fade-in-up">
                            <h4 className="text-accent-orange font-bold tracking-widest uppercase text-sm">How It Works</h4>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                                Accelerated Workflows via <br />Global Collaboration
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                Our "Follow the Sun" delivery model allows us to work on your projects around the clock. By strategically locating our production teams in India while maintaining project management and engineering leadership in the USA, we effectively double the working hours in a day.
                            </p>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                When your day ends, ours begins. You send us markups or new design criteria by evening, and our team processes them while you sleep. By the time you arrive at the office the next morning, the work is ready for review.
                            </p>

                            <ul className="space-y-4 pt-4">
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="text-accent-orange shrink-0" />
                                    <span className="text-gray-700 font-medium">Faster Turnaround Times</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="text-accent-orange shrink-0" />
                                    <span className="text-gray-700 font-medium">Cost-Effective Production</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="text-accent-orange shrink-0" />
                                    <span className="text-gray-700 font-medium">US-Based Quality Control</span>
                                </li>
                            </ul>
                        </div>

                        {/* Interactive Visual Concept */}
                        <div className="relative bg-gray-50 rounded-sm p-8 border border-gray-100 shadow-xl">
                            <div className="flex flex-col gap-8">
                                <div className="flex items-center justify-between p-6 bg-white rounded-sm shadow-sm border-l-4 border-blue-600">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-blue-50 p-3 rounded-full text-blue-600">
                                            <Sun size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">USA Office</h3>
                                            <p className="text-sm text-gray-500">Project Mgmt & Client Coordination</p>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Daytime</span>
                                </div>

                                <div className="flex justify-center">
                                    <Workflow className="text-gray-300 w-8 h-8 animate-pulse" />
                                </div>

                                <div className="flex items-center justify-between p-6 bg-white rounded-sm shadow-sm border-l-4 border-orange-500">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-orange-50 p-3 rounded-full text-orange-500">
                                            <Moon size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">India Office</h3>
                                            <p className="text-sm text-gray-500">Production & Detailing</p>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold bg-orange-100 text-orange-700 px-3 py-1 rounded-full">Nighttime (USA)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. BENEFITS GRID (Blue Theme) */}
            <section className="py-24 bg-primary relative overflow-hidden text-white">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 opacity-10 w-1/3 aspect-square pointer-events-none">
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#FFFFFF" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.9C87.4,-34.7,90.1,-20.4,87.6,-6.8C85.1,6.8,77.4,19.7,68.4,31C59.4,42.3,49.1,51.9,37.8,60.1C26.5,68.3,14.2,75.1,0.9,73.5C-12.4,71.9,-23.7,61.9,-34.3,53.2C-44.9,44.5,-54.8,37.1,-63.3,27.3C-71.8,17.5,-79,5.3,-78.3,-6.5C-77.5,-18.3,-68.8,-29.7,-59.1,-39.7C-49.4,-49.7,-38.7,-58.3,-27,-66.1C-15.3,-73.9,-2.6,-80.9,9.5,-79.8C21.6,-78.7,40.8,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
                    </svg>
                </div>
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-white mb-4">Why Choose This Model?</h2>
                        <p className="text-blue-100 max-w-2xl mx-auto">Optimized for speed, scalability, and cost-efficiency without compromising on quality.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl shadow-lg hover:bg-white/10 transition-all group">
                            <div className="w-14 h-14 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6 text-blue-300 group-hover:text-white transition-colors">
                                <Clock className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">50% Faster Delivery</h3>
                            <p className="text-blue-100">
                                By utilizing a 24-hour production cycle, we can cut traditional project timelines in half, getting you to construction sooner.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl shadow-lg hover:bg-white/10 transition-all group">
                            <div className="w-14 h-14 bg-green-500/20 rounded-lg flex items-center justify-center mb-6 text-green-300 group-hover:text-white transition-colors">
                                <Zap className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Scalable Resources</h3>
                            <p className="text-blue-100">
                                Need to ramp up quickly for a large project? Our global talent pool allows us to scale our team up or down instantly.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl shadow-lg hover:bg-white/10 transition-all group">
                            <div className="w-14 h-14 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6 text-purple-300 group-hover:text-white transition-colors">
                                <Globe className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Competitive Pricing</h3>
                            <p className="text-blue-100">
                                Our hybrid model blends offshore cost advantages with onshore expertise, offering you premium engineering at competitive rates.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA (White Theme) */}
            <section className="py-24 bg-white text-center border-t border-gray-100">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-6 text-primary">Experience the Speed of Innovation</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
                        Speed doesn't have to sacrifice quality. See how our model can work for your next project.
                    </p>
                    <Link href="/contact">
                        <Button className="bg-accent-orange hover:bg-orange-600 text-white font-bold uppercase tracking-widest px-10 py-6 text-lg shadow-xl">
                            Request a Proposal
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
