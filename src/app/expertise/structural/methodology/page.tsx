"use client";

import { cn } from "@/lib/utils";
import { Lightbulb, Compass, FileCheck, HardHat, CheckCircle2, ClipboardList, PenTool, LayoutTemplate, Calculator, ScrollText, BadgeCheck, FileBox, Construction } from "lucide-react";

const processSteps = [
    {
        id: 1,
        title: "Project Intake & Scope Definition",
        icon: <ClipboardList size={24} />,
        description: "We begin with a clear understanding of the project goals, jurisdiction requirements, and expected timelines.",
        details: [
            "Architectural drawings (PDF / DWG / RVT)",
            "Site plan / survey (if available)",
            "Existing building drawings (for remodels)",
            "Jurisdiction + permit requirements (AHJ)"
        ],
        output: "Confirmed scope, deliverable list, and project schedule alignment."
    },
    {
        id: 2,
        title: "Architectural Coordination & Drafting Setup",
        icon: <LayoutTemplate size={24} />,
        description: "Our drafting team prepares clean, coordinated backgrounds for engineering workflows using AutoCAD and Revit/BIM.",
        details: [
            "Sheet setup and title block coordination",
            "Architectural background cleanup",
            "Structural layering standards",
            "BIM coordination support (LOD 350)"
        ],
        output: "Organized drawing framework ready for accurate structural design."
    },
    {
        id: 3,
        title: "Engineering Planning & System Selection",
        icon: <Lightbulb size={24} />,
        description: "We evaluate the architectural intent and select the most practical structural framing system for performance and cost efficiency.",
        details: [
            "Structural framing concept (Wood/Steel/Concrete)",
            "Load path planning (Gravity + Lateral)",
            "Preliminary member sizing guidance",
            "Early risk identification"
        ],
        output: "Structural strategy aligned with project goals and site constraints."
    },
    {
        id: 4,
        title: "Code Compliance & Design Criteria",
        icon: <BadgeCheck size={24} />,
        description: "We establish project-specific criteria based on US codes and local amendments to ensure permit-ready design compliance.",
        details: [
            "Governing building code (IBC / IRC)",
            "Wind, seismic, snow, and live loads (ASCE 7)",
            "Material standards (ACI, AISC, NDS)",
            "Lateral design approach"
        ],
        output: "Design criteria summary used consistently in drawings and calculations."
    },
    {
        id: 5,
        title: "Structural Analysis & Calculations",
        icon: <Calculator size={24} />,
        description: "Our engineers perform detailed design calculations to ensure structural safety, stability, and serviceability.",
        details: [
            "Gravity design (Beams, Columns, Slabs)",
            "Lateral design (Shear walls, Diaphragms)",
            "Overturning resistance and hold-downs",
            "Foundation design (Footings, Mats)"
        ],
        output: "Complete engineering calculation package (as required by AHJ)."
    },
    {
        id: 6,
        title: "Structural Drafting & Documentation",
        icon: <PenTool size={24} />,
        description: "We convert engineering into clear, buildable drawings using AutoCAD and Revit/BIM workflows.",
        details: [
            "Structural cover sheet + general notes",
            "Foundation and framing plans",
            "Sections, details, and schedules",
            "Connection details"
        ],
        output: "Permit-ready structural drawing set with professional drafting quality."
    },
    {
        id: 7,
        title: "Internal QA/QC Review",
        icon: <Compass size={24} />,
        description: "Every project goes through structured quality control to reduce errors, RFIs, and permit review cycles.",
        details: [
            "Load path continuity check",
            "Lateral system completeness",
            "Coordination with architecture",
            "Sheet accuracy and presentation"
        ],
        output: "Final checked set ready for submission."
    },
    {
        id: 8,
        title: "Permit Submittal Support",
        icon: <FileBox size={24} />,
        description: "We provide properly packaged deliverables suitable for submittals and project coordination.",
        details: [
            "Structural drawings (PDF / DWG / RVT)",
            "Engineering calculations package",
            "Submission-ready file naming",
            "Revision tracking support"
        ],
        output: "Submission package aligned with city/permit portal requirements."
    },
    {
        id: 9,
        title: "Plan Check Comments & Resubmittals",
        icon: <ScrollText size={24} />,
        description: "We support the client through permit review by responding to structural comments efficiently and professionally.",
        details: [
            "Plan check response letters",
            "Revised structural drawings",
            "Updated calculations",
            "Quick turnaround resubmittals"
        ],
        output: "Closed plan check comments and permit approval-ready updates."
    },
    {
        id: 10,
        title: "Construction Phase Support",
        icon: <Construction size={24} />,
        description: "Our services continue beyond submittal—ensuring smooth construction coordination and timely responses.",
        details: [
            "RFI responses and clarifications",
            "Alternate framing solutions",
            "Contractor coordination",
            "Field condition updates"
        ],
        output: "Reliable ongoing support to keep construction moving safely."
    }
];

export default function MethodologyPage() {
    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary">
            {/* HERO */}
            <section className="bg-primary text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <span className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4 block">
                        Structural Engineering
                    </span>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
                        Detailed Methodology
                    </h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed font-light">
                        A rigorous, integrated engineering workflow designed to take your project from abstract concept to concrete reality with zero friction.
                    </p>
                </div>
            </section>

            {/* FULL PROCESS */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-5xl mx-auto relative">
                        {/* Vertical Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 transform md:-translate-x-1/2 hidden md:block"></div>
                        <div className="absolute left-[28px] top-0 bottom-0 w-0.5 bg-slate-800 md:hidden"></div>

                        <div className="space-y-12">
                            {processSteps.map((step, index) => (
                                <div key={step.id} className={cn(
                                    "relative flex flex-col md:flex-row gap-8 md:gap-0 items-start",
                                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                                )}>
                                    {/* Spacer for opposite side */}
                                    <div className="hidden md:block md:w-1/2"></div>

                                    {/* Icon Node */}
                                    <div className="absolute left-0 md:left-1/2 w-14 h-14 bg-slate-900 border-4 border-slate-700 rounded-full flex items-center justify-center transform md:-translate-x-1/2 z-10 shrink-0 text-accent-orange shadow-xl hover:border-accent-orange transition-colors duration-300">
                                        {step.icon}
                                    </div>

                                    {/* Content Card */}
                                    <div className={cn(
                                        "ml-20 md:ml-0 md:w-1/2 pl-0",
                                        index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                                    )}>
                                        <div className="bg-slate-800/50 border border-slate-700/50 p-6 md:p-8 rounded-sm hover:border-accent-orange/30 transition-all duration-300 group">
                                            <div className={cn(
                                                "flex flex-col gap-4",
                                                index % 2 === 0 ? "md:items-end" : "md:items-start"
                                            )}>
                                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Step {step.id < 10 ? `0${step.id}` : step.id}</span>
                                                <h3 className="text-xl font-bold text-white group-hover:text-accent-orange transition-colors">{step.title}</h3>
                                                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                                                    {step.description}
                                                </p>

                                                {/* Details List */}
                                                <ul className={cn(
                                                    "space-y-2 mb-6",
                                                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                                                )}>
                                                    {step.details.map((detail, i) => (
                                                        <li key={i} className={cn("text-xs text-slate-300 flex items-center gap-2", index % 2 === 0 ? "md:flex-row-reverse" : "")}>
                                                            <div className="w-1.5 h-1.5 rounded-full bg-accent-orange shrink-0"></div>
                                                            {detail}
                                                        </li>
                                                    ))}
                                                </ul>

                                                {/* Output Box */}
                                                <div className="w-full bg-slate-900/80 border border-slate-700 rounded p-4 flex items-start gap-3 text-left">
                                                    <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                                                    <div>
                                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Output</span>
                                                        <p className="text-xs text-slate-200 font-medium">{step.output}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
