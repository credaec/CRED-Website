"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone, Mail, Linkedin, ChevronDown, Facebook, Instagram, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { companyInfo } from "@/lib/data";

// Detailed Menu Structure
const menuItems = [
    {
        title: "Home",
        path: "/",
        dropdown: [
            { title: "Structural Engineering (Default)", path: "/" },
            { title: "Architectural Design", path: "/architectural-design" },
            { title: "MEP Engineering", path: "/mep-engineering" },
        ]
    },
    {
        title: "About",
        path: "/about",
        dropdown: [
            { title: "Global Delivery Model", path: "/about/global-delivery-model" },
            { title: "Quality Assurance", path: "/about/quality-assurance" },
            { title: "Why Credence AEC", path: "/about/why-credence-aec" },
        ]
    },
    {
        title: "Our Expertise",
        path: "/expertise",
        dropdown: [
            { title: "Structural Engineering", path: "/expertise/structural" },
            { title: "Architectural Design", path: "/expertise/architectural" },
            { title: "MEP Engineering", path: "/expertise/mep" },
            { title: "BIM & Digital Engineering", path: "/expertise/bim" },
            { title: "Construction Documentation", path: "/expertise/cd" },
        ]
    },
    {
        title: "Portfolio",
        path: "/projects",
        dropdown: [
            { title: "All Projects", path: "/projects" },
            { title: "Structural Projects", path: "/projects?filter=structural" },
            { title: "Architectural Projects", path: "/projects?filter=architectural" },
            { title: "MEP Projects", path: "/projects?filter=mep" },
        ]
    },
    /*
    {
        title: "Learning Center",
        path: "/learning-center",
        dropdown: [
            { title: "Blogs & Articles", path: "/learning-center" },
            { title: "Case Studies", path: "/learning-center/case-studies" },
            { title: "Code Updates (USA)", path: "/learning-center/codes" },
            { title: "FAQs", path: "/learning-center/faqs" },
        ]
    },
    */
    {
        title: "Training",
        path: "/training",
        dropdown: null // Single Link
    },
    {
        title: "Contact",
        path: "/contact",
        dropdown: null
    }
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Top Utility Bar - Professional & Understated */}
            <div className="bg-primary text-white py-2 text-[10px] md:text-[11px] font-medium tracking-wide hidden lg:block border-b border-primary-light">
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <div className="flex items-center gap-6 opacity-80 hover:opacity-100 transition-opacity">
                        <a href="tel:+17372283270" className="flex items-center gap-2 hover:text-accent-orange transition-colors">
                            <span>US: +1 (737) 228 3270</span>
                        </a>
                        <span className="w-px h-3 bg-white/20"></span>
                        <a href="tel:+919558750426" className="flex items-center gap-2 hover:text-accent-orange transition-colors">
                            <span>IN: +91-9558750426</span>
                        </a>
                        <span className="w-px h-3 bg-white/20"></span>
                        <a href={`mailto:${companyInfo.email}`} className="hover:text-accent-orange transition-colors">
                            {companyInfo.email}
                        </a>
                    </div>

                    <div className="flex items-center gap-4 opacity-80">
                        <div className="flex items-center gap-3 border-r border-white/20 pr-4">
                            <a href={companyInfo.social.linkedin} target="_blank" className="hover:text-white transition-colors"><Linkedin size={12} /></a>
                            <a href={companyInfo.social.facebook} target="_blank" className="hover:text-white transition-colors"><Facebook size={12} /></a>
                            <a href={companyInfo.social.instagram} target="_blank" className="hover:text-white transition-colors"><Instagram size={12} /></a>
                        </div>
                        <button className="flex items-center gap-1 hover:text-white transition-colors">
                            <Search size={12} />
                            <span>Search</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Navigation - High-End Corporate */}
            <header
                className={cn(
                    "sticky top-0 z-50 w-full transition-all duration-500 ease-in-out border-b",
                    isScrolled
                        ? "bg-white/95 backdrop-blur-md border-gray-200 py-3 shadow-[0_4px_20px_rgb(0,0,0,0.03)]"
                        : "bg-white py-5 border-gray-100"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group shrink-0 relative z-50">
                        <div className="relative h-10 w-44 sm:h-14 sm:w-60 transition-all duration-300">
                            {/* Logo container */}
                            <Image
                                src="/images/credence_logo_new.jpg"
                                alt="Credence AEC Innovations"
                                fill
                                className="object-contain object-left"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden xl:flex items-center gap-8">
                        {menuItems.map((item) => (
                            <div
                                key={item.title}
                                className="relative group h-full"
                                onMouseEnter={() => setActiveDropdown(item.title)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <Link
                                    href={item.path}
                                    className="flex items-center gap-1 text-[13px] font-bold text-primary group-hover:text-accent-orange transition-colors uppercase tracking-wide py-4 relative"
                                >
                                    {item.title}
                                    {item.dropdown && <ChevronDown size={14} className="mt-0.5 text-gray-400 group-hover:text-accent-orange group-hover:rotate-180 transition-all duration-300" />}

                                    {/* Hover Underline Animation */}
                                    <span className="absolute bottom-2 left-1/2 w-0 h-0.5 bg-accent-orange transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                                </Link>

                                {/* Mega Menu / Dropdown - Very Professional */}
                                {item.dropdown && (
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-40 w-max shadow-2xl">
                                        <div className="bg-white rounded-sm shadow-2xl border-t-[3px] border-accent-orange overflow-hidden min-w-[260px]">
                                            <div className="p-2 bg-surface">
                                                {item.dropdown.map((subItem) => (
                                                    <Link
                                                        key={subItem.title}
                                                        href={subItem.path}
                                                        className="block px-6 py-3 text-sm text-secondary hover:text-primary hover:bg-white hover:shadow-sm transition-all duration-200 rounded-sm"
                                                    >
                                                        {subItem.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center">
                        <Button className="bg-accent-orange hover:bg-orange-600 text-white font-bold rounded-sm px-6 py-5 text-xs uppercase tracking-widest shadow-lg shadow-orange-500/10 transition-all duration-300 hover:-translate-y-0.5 border border-transparent">
                            Start Your Project
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="xl:hidden p-2 text-primary hover:text-accent-orange transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {isOpen && (
                    <div className="xl:hidden fixed inset-0 top-[110px] bg-white z-40 overflow-y-auto animate-fade-in-up border-t border-gray-100 pb-20">
                        <div className="container mx-auto px-6 py-8 flex flex-col gap-2">
                            {menuItems.map((item) => (
                                <div key={item.title} className="border-b border-gray-50 last:border-0 pb-2">
                                    <div className="flex items-center justify-between py-3 group">
                                        <Link
                                            href={item.path}
                                            className="text-lg font-bold text-primary group-hover:text-accent-orange transition-colors"
                                            onClick={() => !item.dropdown && setIsOpen(false)}
                                        >
                                            {item.title}
                                        </Link>
                                        {item.dropdown && <ChevronDown size={18} className="text-gray-300" />}
                                    </div>
                                    {item.dropdown && (
                                        <div className="bg-surface pl-4 py-3 space-y-3 rounded-sm mb-3 border-l-2 border-accent-orange/20">
                                            {item.dropdown.map((subItem) => (
                                                <Link
                                                    key={subItem.title}
                                                    href={subItem.path}
                                                    className="block text-sm font-medium text-gray-500 hover:text-accent-orange transition-colors"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {subItem.title}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-8">
                                <Button className="w-full py-6 text-sm bg-accent-orange hover:bg-orange-600 text-white font-bold uppercase tracking-widest shadow-md">
                                    Schedule a Consultation
                                </Button>
                            </div>

                            {/* Mobile Contact Info */}
                            <div className="pt-4 border-t border-gray-100 mt-4 space-y-4">
                                <div className="space-y-3">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Contact Us</h4>
                                    <div className="flex flex-col gap-3">
                                        <a href="tel:+17372283270" className="flex items-center gap-3 text-primary hover:text-accent-orange transition-colors group">
                                            <div className="p-2 bg-gray-50 rounded-full group-hover:bg-accent-orange/10 transition-colors">
                                                <Phone size={16} className="text-accent-orange" />
                                            </div>
                                            <span className="font-bold">US: +1 (737) 228 3270</span>
                                        </a>
                                        <a href="tel:+919558750426" className="flex items-center gap-3 text-primary hover:text-accent-orange transition-colors group">
                                            <div className="p-2 bg-gray-50 rounded-full group-hover:bg-accent-orange/10 transition-colors">
                                                <Phone size={16} className="text-accent-orange" />
                                            </div>
                                            <span className="font-bold">IN: +91-9558750426</span>
                                        </a>
                                        <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 text-primary hover:text-accent-orange transition-colors group">
                                            <div className="p-2 bg-gray-50 rounded-full group-hover:bg-accent-orange/10 transition-colors">
                                                <Mail size={16} className="text-accent-orange" />
                                            </div>
                                            <span className="font-bold">{companyInfo.email}</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                )}
            </header >
        </>
    );
}
