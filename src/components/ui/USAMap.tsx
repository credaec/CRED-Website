"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";

type StateData = {
    id: string;
    name: string;
    x: number; // percentage from left
    y: number; // percentage from top
    status: "active" | "capability";
    projects?: number;
};

const states: StateData[] = [
    // West
    { id: "WA", name: "Washington", x: 12, y: 12, status: "active", projects: 4 },
    { id: "OR", name: "Oregon", x: 10, y: 22, status: "active" },
    { id: "CA", name: "California", x: 8, y: 45, status: "active", projects: 8 },
    { id: "NV", name: "Nevada", x: 16, y: 38, status: "active" },
    { id: "AZ", name: "Arizona", x: 20, y: 55, status: "active" },
    { id: "CO", name: "Colorado", x: 35, y: 45, status: "active", projects: 6 },
    { id: "UT", name: "Utah", x: 25, y: 42, status: "active" },
    // Midwest
    { id: "TX", name: "Texas", x: 48, y: 70, status: "active", projects: 12 },
    { id: "IL", name: "Illinois", x: 62, y: 38, status: "active", projects: 2 },
    { id: "OH", name: "Ohio", x: 72, y: 38, status: "active" },
    { id: "MI", name: "Michigan", x: 68, y: 30, status: "active" },
    { id: "MO", name: "Missouri", x: 58, y: 48, status: "active" },
    { id: "MN", name: "Minnesota", x: 55, y: 25, status: "active" },
    // Northeast
    { id: "NY", name: "New York", x: 88, y: 25, status: "active", projects: 3 },
    { id: "PA", name: "Pennsylvania", x: 82, y: 32, status: "active" },
    { id: "MA", name: "Massachusetts", x: 92, y: 22, status: "active" },
    { id: "NJ", name: "New Jersey", x: 87, y: 30, status: "active" },
    // South
    { id: "FL", name: "Florida", x: 78, y: 82, status: "active", projects: 5 },
    { id: "GA", name: "Georgia", x: 75, y: 65, status: "active", projects: 4 },
    { id: "NC", name: "North Carolina", x: 80, y: 52, status: "active" },
    { id: "TN", name: "Tennessee", x: 70, y: 55, status: "active" },
    { id: "VA", name: "Virginia", x: 82, y: 45, status: "active" },
];

export function USAMap() {
    const [hoveredState, setHoveredState] = useState<StateData | null>(null);

    return (
        <div className="relative w-full aspect-[4/3] md:aspect-[16/9] bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl group">

            {/* Background Map Image */}
            <div className="absolute inset-0 opacity-80 transition-opacity duration-500 group-hover:opacity-100 mix-blend-screen">
                <Image
                    src="/images/usa-map-schematic.png"
                    alt="USA Map Schematic"
                    fill
                    className="object-cover object-center"
                    priority
                />
            </div>

            {/* Grid Overlay for Tech Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            {/* Interactive Markers */}
            {states.map((state) => (
                <motion.div
                    key={state.id}
                    className="absolute cursor-pointer z-10"
                    style={{ left: `${state.x}%`, top: `${state.y}%` }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 + Math.random() * 0.5 }}
                    onMouseEnter={() => setHoveredState(state)}
                    onMouseLeave={() => setHoveredState(null)}
                >
                    <div className="relative -translate-x-1/2 -translate-y-1/2">
                        {/* Pulse Effect */}
                        <div className="absolute inset-0 rounded-full animate-ping opacity-75 bg-accent-orange w-3 h-3"></div>

                        {/* Dot */}
                        <div className="relative rounded-full w-3 h-3 border border-white shadow-lg bg-accent-orange"></div>

                        {/* Tooltip */}
                        {hoveredState?.id === state.id && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-lg shadow-2xl min-w-[160px] z-50 pointer-events-none"
                            >
                                <div className="text-xs font-bold text-accent-orange uppercase tracking-wider mb-1">
                                    Service Capable
                                </div>
                                <div className="text-lg font-bold flex items-center gap-2">
                                    <MapPin size={16} className="text-accent-orange" />
                                    {state.name}
                                </div>
                                {state.projects && (
                                    <div className="text-sm text-slate-400 mt-1">
                                        {state.projects} Active Projects
                                    </div>
                                )}
                                {/* Arrow */}
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900"></div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-6 right-6 bg-slate-950/90 backdrop-blur-md p-4 rounded-lg border border-white/10 text-xs text-white shadow-xl">
                <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-accent-orange border border-white animate-pulse"></span>
                    <span className="font-bold tracking-wide uppercase">Service Area (All 50 States)</span>
                </div>
            </div>

        </div>
    );
}
