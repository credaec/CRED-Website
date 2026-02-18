"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowLeft, MessageCircleQuestion, HelpCircle } from "lucide-react";

export default function FAQsPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative w-full py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-blue-950/50" />
                    {/* Pattern */}
                    <div className="absolute right-0 top-0 w-1/3 h-full bg-accent-orange/10 skew-x-12 opacity-50"></div>
                </div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <Link href="/learning-center" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors text-sm font-bold uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Learning Center
                    </Link>
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-accent-orange mb-6 mx-auto ring-1 ring-white/20">
                        <HelpCircle size={32} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
                        Common questions about our structural engineering services, permitting process, and pricing models.
                    </p>
                </div>
            </section>

            {/* 2. FAQ CONTENT */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 max-w-3xl">

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-accent-orange text-sm font-bold">01</span>
                            General Questions
                        </h2>
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border border-gray-200">
                                <AccordionTrigger className="text-lg font-bold text-primary py-6 hover:text-accent-orange hover:no-underline">What states are you licensed in?</AccordionTrigger>
                                <AccordionContent className="text-gray-600 leading-relaxed pb-6 text-base">
                                    We hold PE (Professional Engineer) licenses in over 50 states, including California, Texas, Florida, and New York. This allows us to sign and seal drawings for projects nationwide.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border border-gray-200">
                                <AccordionTrigger className="text-lg font-bold text-primary py-6 hover:text-accent-orange hover:no-underline">What is your typical turnaround time?</AccordionTrigger>
                                <AccordionContent className="text-gray-600 leading-relaxed pb-6 text-base">
                                    For standard residential projects, our typical turnaround is 2-3 weeks. Larger commercial or multi-family projects vary based on complexity, but we usually deliver initial permit sets within 4-6 weeks.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-bold">02</span>
                            Engineering & Technical
                        </h2>
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border border-gray-200">
                                <AccordionTrigger className="text-lg font-bold text-primary py-6 hover:text-accent-orange hover:no-underline">Do you use BIM/Revit?</AccordionTrigger>
                                <AccordionContent className="text-gray-600 leading-relaxed pb-6 text-base">
                                    Yes, we are a BIM-first firm. All our projects are modeled in Revit Structure or Tekla to ensuring full coordination with architectural and MEP models (LOD 300-400).
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border border-gray-200">
                                <AccordionTrigger className="text-lg font-bold text-primary py-6 hover:text-accent-orange hover:no-underline">Can you help with soft-story retrofits?</AccordionTrigger>
                                <AccordionContent className="text-gray-600 leading-relaxed pb-6 text-base">
                                    Absolutely. We specialize in seismic retrofits for multi-family buildings, specifically addressing soft-story ordinances in Los Angeles and the Bay Area.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600 text-sm font-bold">03</span>
                            Process & Permitting
                        </h2>
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            <AccordionItem value="item-5" className="bg-white px-6 rounded-xl border border-gray-200">
                                <AccordionTrigger className="text-lg font-bold text-primary py-6 hover:text-accent-orange hover:no-underline">Do you handle city corrections?</AccordionTrigger>
                                <AccordionContent className="text-gray-600 leading-relaxed pb-6 text-base">
                                    Yes. Our fee typically includes addressing one to two rounds of structural plan check comments from the city or jurisdiction to ensure you get your permit.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Still have questions?</h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
                        Can't find the answer you're looking for? Please chat to our friendly team.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-full text-lg shadow-lg">
                            Contact Support
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
