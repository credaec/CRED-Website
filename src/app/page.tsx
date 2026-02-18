"use client";

import Link from "next/link";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { WhoWeAre } from "@/components/sections/WhoWeAre";

import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { HomeExpertisePreview } from "@/components/sections/HomeExpertisePreview";
import { CredenceProcess } from "@/components/sections/CredenceProcess";
import { USACoverage } from "@/components/sections/USACoverage";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Shield, Layers, PenTool, FileCheck, Home as HomeIcon, Building2, Wind, Activity, Users, Anchor, Hammer, HelpCircle, Plus, Star, Quote, Award, Linkedin, MousePointerClick, Zap, Clock, Database, Phone, Mail, MapPin } from "lucide-react";
import { services, projects, team } from "@/lib/data";
import { useState, useEffect } from "react";

// --- Typewriter Component ---
const Typewriter = ({ text, delay = 50 }: { text: string; delay?: number }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text]);

  return <span>{currentText}<span className="animate-pulse">|</span></span>;
};

// --- Icon Map ---
const iconMap: Record<string, React.ReactNode> = {
  "Home": <HomeIcon size={24} />, // Reduced ion size for elegance
  "Building2": <Building2 size={24} />,
  "Layers": <Layers size={24} />,
  "Wind": <Wind size={24} />,
  "Activity": <Activity size={24} />,
  "PenTool": <PenTool size={24} />,
  "Shield": <Shield size={24} />,
  "Anchor": <Anchor size={24} />,
  "Hammer": <Hammer size={24} />,
  "FileCheck": <FileCheck size={24} />,
};

const faqs = [
  {
    question: "Do I need a structural engineer for removing a wall?",
    answer: "Yes. If the wall is load-bearing, removing it without proper support can cause your roof or upper floors to sag or collapse. We provide the necessary beam calculations and signed plans for permitting."
  },
  {
    question: "Turnaround time for residential plans?",
    answer: "For standard projects like wall removals or additions, our typical turnaround is 5-7 business days. Complex custom homes may take 2-3 weeks depending on architectural changes."
  },
  {
    question: "Which states are you licensed in?",
    answer: "We hold Professional Engineering (P.E.) licenses in 9 states, including Texas, California, Florida, Washington, and New York. Contact us to verify your specific location."
  },
  {
    question: "Permitting process assistance?",
    answer: "We provide the 'Structural Set' of stamped drawings and calculations required for the permit. We respond to all plan check comments at no additional cost."
  }
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const featuredProject = projects[0];

  return (
    <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

      {/* 1. HERO: Structural Engineering Focus */}
      {/* 1. HERO: Structural Engineering Focus - BRIGHT & PROFESSIONAL */}
      {/* 1. HERO: Executive Split Layout (The "Best Design" Standard) */}
      {/* 1. HERO: Interactive Slider (Executive Split) */}
      <HeroSlider />

      {/* 2. WHO WE ARE: High-End Redesign */}
      <WhoWeAre />

      {/* 2. WHY CHOOSE US? - Minimalist Grid */}
      <WhyChooseUs />

      {/* 3. EXPERTISE PREVIEW: Simple Cards + Link */}
      <HomeExpertisePreview />

      {/* 4. OUR PROCESS: Credence Methodology */}
      <CredenceProcess />

      {/* 4. OUR PORTFOLIO - Summary Showcase */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">

          {/* Header */}
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4 block">Our Work</span>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                Engineered for <span className="text-accent-orange">Impact.</span>
              </h3>
            </div>
            <Link href="/projects" className="hidden md:inline-flex items-center text-sm font-bold text-slate-900 border-b border-slate-900 pb-1 hover:text-accent-orange hover:border-accent-orange transition-colors">
              View Full Portfolio <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Clean 3-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Project 1: Commercial (Apex Tech Park) */}
            <Link href="/projects/3" className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-4 shadow-lg group-hover:shadow-xl transition-all">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10"></div>
                <img
                  src="/images/Com_Boulder_NV.jpg"
                  alt="Apex Tech Park"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1">Commercial</span>
                </div>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-accent-orange transition-colors">Las Vegas, NV</h4>
            </Link>

            {/* Project 2: Residential (Austin Farmhouse) */}
            <Link href="/projects/1" className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-4 shadow-lg group-hover:shadow-xl transition-all">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10"></div>
                <img
                  src="/images/Res_Craig_CA.jpg"
                  alt="Austin Modern Farmhouse"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1">Residential</span>
                </div>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-accent-orange transition-colors">Los Angeles, CA</h4>
            </Link>

            {/* Project 3: Industrial (Highland Heights) */}
            <Link href="/projects/4" className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-4 shadow-lg group-hover:shadow-xl transition-all">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10"></div>
                <img
                  src="/images/Indus_KBG_Houston_TX.jpg"
                  alt="Highland Heights MEP"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1">Industrial</span>
                </div>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-accent-orange transition-colors">Houston, TX</h4>
            </Link>

          </div>

          <div className="mt-12 text-center md:hidden">
            <Link href="/projects" className="inline-flex items-center text-sm font-bold text-slate-900 border-b border-accent-orange pb-1">
              View All Projects <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. USA COVERAGE - Interactive Map (HIDDEN FOR FUTURE GLOBAL EXPANSION) */}
      {/* <USACoverage /> */}

      {/* 6. TESTIMONIALS - Infinite Marquee (HIDDEN FOR NOW) */}
      {/*
      <section className="py-24 bg-glossy text-white border-t border-primary relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-10 mix-blend-overlay">
          <img
            src="/images/testimonial-bg.png"
            alt="Background Pattern"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 via-transparent to-primary-dark/80"></div>
        </div>

        <div className="container mx-auto px-6 mb-16 text-center max-w-3xl relative z-10">
          <h2 className="text-xs font-bold text-accent-orange tracking-[0.25em] uppercase mb-4">Client Success</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">Trusted by Industry Leaders.</h3>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            We don&apos;t just engineer buildings; we engineer strong partnerships.
          </p>
        </div>

        <div className="relative w-full group">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-scroll w-max group-hover:[animation-play-state:paused]">
            {[
              {
                name: "Sarah Jenkins", role: "Lead Architect, Modern Living", badge: "Verified Partner", badgeColor: "bg-green-100 text-green-700",
                quote: "Credence’s team provided incredibly detailed framing plans that sailed through city permitting. Their attention to load paths saved us significant construction costs."
              },
              {
                name: "Mark Thompson", role: "Director, Urban Develop Co.", badge: "Verified Partner", badgeColor: "bg-green-100 text-green-700",
                quote: "In commercial development, time is money. Credence delivered the structural package ahead of schedule and responded to RFIs within hours."
              },
              {
                name: "Emily & James R.", role: "Homeowners, Austin TX", badge: "Verified Client", badgeColor: "bg-blue-100 text-blue-700",
                quote: "We were nervous about our complex remodel, but Credence made the engineering process transparent and stress-free."
              },
              {
                name: "David Chen", role: "Structural Lead, Skyline Construction", badge: "Verified Partner", badgeColor: "bg-green-100 text-green-700",
                quote: "One of the few engineering firms that actually understands constructability. Their designs are practical, efficient, and easy to build."
              },
              {
                name: "Amanda Lopez", role: "Real Estate Investor", badge: "Verified Client", badgeColor: "bg-blue-100 text-blue-700",
                quote: "I rely on Credence for all my property assessments. Their forensic reports are thorough and have saved me from bad investments multiple times."
              },
              {
                name: "Sarah Jenkins", role: "Lead Architect, Modern Living", badge: "Verified Partner", badgeColor: "bg-green-100 text-green-700",
                quote: "Credence’s team provided incredibly detailed framing plans that sailed through city permitting. Their attention to load paths saved us significant construction costs."
              },
              {
                name: "Mark Thompson", role: "Director, Urban Develop Co.", badge: "Verified Partner", badgeColor: "bg-green-100 text-green-700",
                quote: "In commercial development, time is money. Credence delivered the structural package ahead of schedule and responded to RFIs within hours."
              },
              {
                name: "Emily & James R.", role: "Homeowners, Austin TX", badge: "Verified Client", badgeColor: "bg-blue-100 text-blue-700",
                quote: "We were nervous about our complex remodel, but Credence made the engineering process transparent and stress-free."
              },
              {
                name: "David Chen", role: "Structural Lead, Skyline Construction", badge: "Verified Partner", badgeColor: "bg-green-100 text-green-700",
                quote: "One of the few engineering firms that actually understands constructability. Their designs are practical, efficient, and easy to build."
              },
              {
                name: "Amanda Lopez", role: "Real Estate Investor", badge: "Verified Client", badgeColor: "bg-blue-100 text-blue-700",
                quote: "I rely on Credence for all my property assessments. Their forensic reports are thorough and have saved me from bad investments multiple times."
              }
            ].map((testimonial, index) => (
              <div key={index} className="w-[400px] mx-4 flex-shrink-0 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="flex text-accent-orange mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <Quote className="w-8 h-8 text-gray-200 mb-4" />
                <p className="text-primary italic text-lg leading-relaxed mb-6 line-clamp-4">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-primary shrink-0">
                    {testimonial.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-secondary mb-1">{testimonial.role}</p>
                    <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm ${testimonial.badgeColor}`}>
                      {testimonial.badge}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}



      {/* 6. CTA - Final Polish: Glossy Dark Theme (Swapped from Light) */}
      <section className="py-16 relative overflow-hidden text-center bg-glossy border-t border-primary">

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              Architecture. Structure. MEP. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-orange-600">
                Unified for Impact.
              </span>
            </h2>

            <p className="text-base md:text-lg text-blue-100 font-light leading-relaxed mb-8 max-w-2xl mx-auto">
              In an industry fragmented by silos, we don't just bridge the gap—we eliminate it. Credence unifies architectural vision with structural precision and MEP efficiency, delivering a seamless, conflict-free construction process. We are the partners who ensure your legacy is built exactly as you imagined.
            </p>

            <div>
              <Button size="lg" className="h-12 px-8 bg-accent-orange hover:bg-white hover:text-primary-dark text-white font-bold text-sm tracking-widest uppercase rounded-sm shadow-xl shadow-orange-900/20 transition-all hover:scale-[1.02]" asChild>
                <Link href="/contact">
                  Start Your Project
                </Link>
              </Button>
            </div>

          </div>
        </div>
      </section>
    </div >
  );
}
