import Link from "next/link";
import { ArrowRight, Home, Building2, Anchor, Activity, PenTool, FileCheck, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

const expertiseList = [
    {
        title: "Structural Concept & Feasibility",
        desc: "Early-stage structural planning, system selection, and feasibility checks to support project direction.",
        icon: <PenTool size={24} />
    },
    {
        title: "Residential Structural Design",
        desc: "Structural design for single-family homes, additions, remodels, ADUs/DADUs, and multi-family housing.",
        icon: <Home size={24} />
    },
    {
        title: "Commercial Structural Design",
        desc: "Engineering solutions for retail, office, mixed-use, and light industrial structures with optimized framing systems.",
        icon: <Building2 size={24} />
    },
    {
        title: "Gravity & Lateral Analysis",
        desc: "Complete gravity and lateral force-resisting system design for wind and seismic performance.",
        icon: <Activity size={24} />
    },
    {
        title: "Permit & Construction Drawings",
        desc: "Structural permit sets including framing plans, foundation plans, details, schedules, and notes aligned with US codes.",
        icon: <FileCheck size={24} />
    },
    {
        title: "Structural Retrofits & Strengthening",
        desc: "Seismic upgrades, foundation retrofits, beam replacements, and strengthening solutions for existing buildings.",
        icon: <Hammer size={24} />
    }
];

export function HomeExpertisePreview() {
    return (
        <section className="py-24 bg-gray-50 border-t border-gray-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4">Core Specialization</h2>
                    <h3 className="text-4xl font-bold text-primary tracking-tight mb-6">Structural Design Services</h3>
                    <p className="text-secondary font-light text-lg">
                        Comprehensive structural engineering solutions for residential, commercial, and institutional projects—focused on safety, stability, and code compliance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {expertiseList.map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-gray-100 hover:shadow-xl hover:border-accent-orange/30 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-gray-50 text-accent-orange rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-orange group-hover:text-white transition-colors">
                                {item.icon}
                            </div>
                            <h4 className="text-xl font-bold text-primary mb-3">{item.title}</h4>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.desc}</p>
                            <Link href="/expertise" className="text-xs font-bold text-accent-orange uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                                Learn More <ArrowRight size={14} />
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button variant="outline" size="lg" className="border-slate-200 text-slate-600 hover:text-accent-orange hover:border-accent-orange" asChild>
                        <Link href="/expertise">View All Capabilities</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
