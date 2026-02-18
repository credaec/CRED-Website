"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Building2, Anchor, Activity, Layers, ArrowRight, CheckCircle, Component, Hammer, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

// --- DATA STRUCTURE ---

const expertiseData = [
    {
        id: "residential",
        title: "Residential Structure",
        icon: <Home size={20} />,
        shortDesc: "Custom Homes, Remodels & ADUs",
        image: "https://images.unsplash.com/photo-1600596542815-e32c8cc13bc9?q=80&w=2670&auto=format&fit=crop",
        fullDesc: "We provide professional structural design support for custom homes, remodels, and additions across the USA. From luxury estates to efficient ADUs, we ensure your vision is safe and buildable.",
        capabilities: [
            { title: "Single-Family", desc: "Custom Luxury & Spec Homes" },
            { title: "Multi-Family", desc: "Townhomes & Row Houses" },
            { title: "ADUs", desc: "Detached Units & Garage Conversions" },
            { title: "Renovations", desc: "Load Bearing Wall Removal" },
            { title: "Additions", desc: "Second Story & Extensions" },
            { title: "Exterior", desc: "Decks, Porches & Retaining Walls" }
        ],
        materials: ["Wood Framing", "Structural Steel", "Concrete / ICF", "CMU Masonry"]
    },
    {
        id: "commercial",
        title: "Commercial Structure",
        icon: <Building2 size={20} />,
        shortDesc: "Steel, Concrete & TI",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop",
        fullDesc: "Optimized structural solutions for commercial developments. We balance architectural constraints with constructability to deliver cost-effective steel and concrete designs.",
        capabilities: [
            { title: "Retail Shells", desc: "Flexible Commercial Spaces" },
            { title: "Office Buildings", desc: "Steel Frame Structures" },
            { title: "Tenant Improvements", desc: "Interior Structural Mods" },
            { title: "Industrial", desc: "Warehouses & Manufacturing" }
        ],
        materials: ["Red Iron Steel", "Tilt-Up Concrete", "Composite Decks", "Light Gauge Steel"]
    },
    {
        id: "foundation",
        title: "Foundation & Earth",
        icon: <Anchor size={20} />,
        shortDesc: "Retaining & Shoring",
        image: "https://images.unsplash.com/photo-1590486803833-1c5c021e8999?q=80&w=2670&auto=format&fit=crop",
        fullDesc: "Ground-up engineering integrity. We specialize in challenging soil conditions, hillsides, and excavation support systems.",
        capabilities: [
            { title: "Shallow Foundations", desc: "Spread Footings & Mats" },
            { title: "Deep Foundations", desc: "Piles & Caissons" },
            { title: "Retaining Walls", desc: "Cantilever & Segmented" },
            { title: "Shoring", desc: "Temporary Excavation Support" }
        ],
        materials: ["Reinforced Concrete", "Shotcrete", "Helical Piles", "Geogrid"]
    },
    {
        id: "analysis",
        title: "Advanced Analysis",
        icon: <Activity size={20} />,
        shortDesc: "FEA & Retrofit",
        image: "https://images.unsplash.com/photo-1581094794320-c9146e01e720?q=80&w=2670&auto=format&fit=crop",
        fullDesc: "Using cutting-edge technology to solve complex structural behavior problems. We ensure safety and performance under extreme loading conditions.",
        capabilities: [
            { title: "Finite Element", desc: "Complex Stress Analysis" },
            { title: "Seismic Retrofit", desc: "Soft Story & URM Fixes" },
            { title: "Vibration Analysis", desc: "Floor Performance" },
            { title: "Value Engineering", desc: "Material Optimization" }
        ],
        materials: ["Performance Based", "Damping Systems", "Fiber Wrap (FRP)", "Steel Bracing"]
    },
    {
        id: "integrated",
        title: "Integrated Design",
        icon: <Layers size={20} />,
        shortDesc: "Architecture & MEP",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2670&auto=format&fit=crop",
        fullDesc: "One team, one model. We integrate structural engineering directly with architectural design and MEP systems to eliminate clashes and streamline construction.",
        capabilities: [
            { title: "Architectural", desc: "Aesthetics + Structure" },
            { title: "MEP Engineering", desc: "Clash-Free Systems" },
            { title: "BIM Coordination", desc: "LOD 350/400 Modeling" },
            { title: "Permit Sets", desc: "Full Multi-Discipline Packages" }
        ],
        materials: ["Revit", "Navisworks", "AutoCAD", "Rendering"]
    }
];

export function ExpertiseTabs() {
    const [activeTab, setActiveTab] = useState(expertiseData[0].id);
    const activeContent = expertiseData.find(item => item.id === activeTab) || expertiseData[0];

    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden" id="expertise-section">
            <div className="container mx-auto px-6 relative z-10">

                {/* HEADER */}
                <div className="mb-16">
                    <span className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4 block">
                        Our Expertise
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                        Engineering Excellence. <br />
                        <span className="text-slate-400">Delivered.</span>
                    </h2>
                </div>

                {/* MAIN LAYOUT */}
                <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">

                    {/* LEFT: Navigation Tabs */}
                    <div className="w-full lg:w-1/3 flex flex-col gap-3">
                        {expertiseData.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={cn(
                                    "group text-left p-6 rounded-xl transition-all duration-300 border border-transparent relative overflow-hidden",
                                    activeTab === item.id
                                        ? "bg-white shadow-xl shadow-slate-200/60 border-accent-orange/10 scale-[1.02]"
                                        : "bg-white/50 hover:bg-white hover:shadow-md"
                                )}
                            >
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className={cn(
                                        "w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300",
                                        activeTab === item.id ? "bg-accent-orange text-white" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                                    )}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className={cn("font-bold text-lg", activeTab === item.id ? "text-slate-900" : "text-slate-700")}>
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 font-medium">{item.shortDesc}</p>
                                    </div>
                                    {/* Active Indicator Arrow */}
                                    {activeTab === item.id && (
                                        <motion.div
                                            layoutId="activeTabArrow"
                                            className="absolute right-6 text-accent-orange"
                                        >
                                            <ArrowRight size={20} />
                                        </motion.div>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* RIGHT: Content Area */}
                    <div className="w-full lg:w-2/3 relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeContent.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100 h-full flex flex-col"
                            >
                                {/* Background Image Header */}
                                <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden mb-8 shrink-0">
                                    <Image
                                        src={activeContent.image}
                                        alt={activeContent.title}
                                        fill
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                                        <div>
                                            <div className="flex items-center gap-2 text-accent-orange font-bold text-xs uppercase tracking-widest mb-2">
                                                {activeContent.icon}
                                                <span>Core Discipline</span>
                                            </div>
                                            <h3 className="text-3xl text-white font-bold">{activeContent.title}</h3>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="mb-10">
                                    <p className="text-slate-600 text-lg leading-relaxed">{activeContent.fullDesc}</p>
                                </div>

                                {/* Capabilities Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                                    {activeContent.capabilities.map((cap, i) => (
                                        <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-accent-orange/20 transition-colors">
                                            <CheckCircle className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                                            <div>
                                                <h4 className="font-bold text-slate-900 text-sm">{cap.title}</h4>
                                                <p className="text-xs text-slate-500">{cap.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Materials/Tools Footer */}
                                <div className="mt-auto pt-8 border-t border-slate-100">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">specialized in</p>
                                    <div className="flex flex-wrap gap-3">
                                        {activeContent.materials.map((mat, i) => (
                                            <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
                                                {mat}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </section>
    );
}
