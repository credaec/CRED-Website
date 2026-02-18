"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, ChevronRight, ChevronLeft } from "lucide-react";

// --- Typewriter Component ---
const Typewriter = ({ text, delay = 50, startDelay = 0 }: { text: string; delay?: number; startDelay?: number }) => {
    const [currentText, setCurrentText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        setCurrentText("");
        setCurrentIndex(0);
        setHasStarted(false);
    }, [text]);

    useEffect(() => {
        const startTimeout = setTimeout(() => {
            setHasStarted(true);
        }, startDelay);
        return () => clearTimeout(startTimeout);
    }, [startDelay, text]);

    useEffect(() => {
        if (hasStarted && currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setCurrentText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }, delay);
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, delay, hasStarted, text]);

    return <span>{currentText}<span className="animate-pulse text-accent-orange">|</span></span>;
};

// --- Slide Data ---
const slides = [
    {
        id: 1,
        subtitle: "Global Structural Engineering Partner",
        titleStart: "PRECISION",
        titleTypewriter: "ENGINEERING.",
        desc: "Delivering safe, code-compliant structural design and analysis for residential, commercial, and institutional projects across the USA. Engineered for strength, stability, and long-term performance.",
        image: "/images/hero-new.jpg",
        trust: ["USA Code Compliant", "Permit-Ready Drawings", "Fast Turnaround"],
        linkProj: "/projects",
        linkContact: "/contact"
    },
    {
        id: 2,
        subtitle: "Residential Expertise",
        titleStart: "DREAM",
        titleTypewriter: "HOMES BUILT.",
        desc: "From custom luxury estates to efficient multi-family framing, we ensure every home is structurally sound and cost-optimized.",
        image: "/images/portfolio_tx_residential.png",
        trust: ["Wood Framing Masters", "Foundation Design", "Inspectable Plans"],
        linkProj: "/expertise/structural",
        linkContact: "/contact"
    },
    {
        id: 3,
        subtitle: "Commercial Solutions",
        titleStart: "SCALABLE",
        titleTypewriter: "STRUCTURES.",
        desc: "Robust engineering for retail, office, and industrial spaces. We navigate complex steel and concrete codes to keep your project on schedule.",
        image: "/images/portfolio_tx_retail.png",
        trust: ["Steel & Concrete", "Value Engineering", "Project Coordination"],
        linkProj: "/expertise/structural",
        linkContact: "/contact"
    }
];

export function HeroSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(1); // 1 = next (right to left), -1 = prev (left to right)
    const [key, setKey] = useState(0); // Force re-render for animations

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 8000);
        return () => clearInterval(interval);
    }, [currentSlide]);

    const handleNext = () => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setKey(prev => prev + 1);
    };

    const handlePrev = () => {
        setDirection(-1);
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
        setKey(prev => prev + 1);
    };

    const slide = slides[currentSlide];

    return (
        <section className="relative w-full min-h-[90vh] grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-glossy group">

            {/* LEFT COL: Content */}
            <div className="relative z-20 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20 lg:py-0 overflow-hidden">
                {/* Noise Texture */}
                <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5 pointer-events-none"></div>

                {/* Content Container with Animation Key */}
                <div key={key} className="max-w-xl animate-in-slide">
                    <div className="flex items-center gap-3 mb-8">
                        <span className="w-16 h-1 bg-accent-orange"></span>
                        <span className="text-sm font-bold tracking-[0.25em] uppercase text-white/80">
                            {slide.subtitle}
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6 drop-shadow-lg min-h-[2.2em]">
                        {slide.titleStart} <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                            <Typewriter text={slide.titleTypewriter} delay={80} startDelay={400} />
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-blue-100 leading-relaxed font-light mb-10 border-l-2 border-accent-orange/50 pl-6 animate-fade-in-up delay-200">
                        <strong className="text-white">Credence AEC Innovations</strong> {slide.desc.replace('Credence AEC Innovations', '')}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 animate-fade-in-up delay-300">
                        <Link href={slide.linkContact} className="group">
                            <Button size="lg" className="h-14 px-8 bg-accent-orange hover:bg-orange-600 text-white font-bold text-sm tracking-widest uppercase rounded-sm shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1">
                                Start Project
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href={slide.linkProj} className="group">
                            <Button size="lg" className="h-14 px-8 bg-white text-slate-900 hover:bg-slate-200 font-bold text-sm tracking-widest uppercase rounded-sm transition-all duration-300 shadow-lg">
                                Our Portfolio
                            </Button>
                        </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-8 opacity-70 animate-fade-in delay-500">
                        {slide.trust.map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-accent-orange" />
                                <span className="text-sm text-white font-medium tracking-wide">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation Controls */}
                <div className="absolute bottom-10 left-20 z-30 flex gap-4">
                    <button onClick={handlePrev} className="p-3 border border-white/20 rounded-full text-white hover:bg-white hover:text-slate-900 transition-colors">
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={handleNext} className="p-3 border border-white/20 rounded-full text-white hover:bg-white hover:text-slate-900 transition-colors">
                        <ChevronRight size={20} />
                    </button>
                </div>

                <style jsx>{`
            @keyframes slideInRight {
                from { opacity: 0; transform: translateX(50px); }
                to { opacity: 1; transform: translateX(0); }
            }
            .animate-in-slide {
                animation: slideInRight 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
            }
            .animate-fade-in-up {
                opacity: 0;
                animation: fadeInUp 0.6s ease-out forwards;
            }
             @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .delay-200 { animation-delay: 0.2s; }
            .delay-300 { animation-delay: 0.3s; }
            .delay-500 { animation-delay: 0.5s; }
          `}</style>
            </div>

            {/* RIGHT COL: Visual Impact */}
            <div className="relative h-[50vh] lg:h-auto w-full overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-slate-900 z-10 opacity-80 lg:opacity-60"></div>

                {/* Slide Image - Sliding Effect */}
                <div key={key} className="absolute inset-0 w-full h-full animate-image-slide">
                    <Image
                        src={slide.image}
                        alt={slide.subtitle}
                        fill
                        className="object-cover"
                        priority
                        quality={100}
                    />
                </div>
                <style jsx>{`
            @keyframes imageSlide {
                from { transform: scale(1.1) translateX(${direction === 1 ? '5%' : '-5%'}); opacity: 0; }
                to { transform: scale(1.1) translateX(0); opacity: 1; }
            }
            .animate-image-slide {
                animation: imageSlide 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
            }
          `}</style>
            </div>

        </section>
    );
}
