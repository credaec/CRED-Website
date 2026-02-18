"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Send, Linkedin, Facebook, Instagram, MessageSquare } from "lucide-react";
import { companyInfo } from "@/lib/data";

import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        message: ""
    });

    const [status, setStatus] = useState({
        loading: false,
        success: false,
        error: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus({ loading: true, success: false, error: "" });

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "Something went wrong");

            setStatus({ loading: false, success: true, error: "" });
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                service: "",
                message: ""
            });
        } catch (error) {
            setStatus({ loading: false, success: false, error: "Failed to send message. Please try again." });
        }
    };

    return (
        <div className="flex flex-col gap-0 font-body bg-white text-primary selection:bg-accent-orange selection:text-white">

            {/* 1. HERO SECTION (Minimal - Brand Blue) */}
            <section className="relative w-full py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/contact-hero-bg.png"
                        alt="Modern AEC Office Interior"
                        fill
                        className="object-cover opacity-40 mix-blend-overlay"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/90 via-primary/70 to-primary-dark/90" />
                </div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
                        Get in <span className="text-accent-orange">Touch</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light">
                        Ready to start your project? Our team is ready to listen.
                    </p>
                </div>
            </section>

            {/* 2. CONTACT CONTENT */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col lg:flex-row">
                        {/* Left Column: Info */}
                        <div className="lg:w-2/5 p-12 bg-primary text-white relative overflow-hidden">
                            {/* Decorative blur removed for flat look */}

                            <h2 className="text-2xl font-bold mb-8 text-white">Contact Information</h2>
                            <p className="text-blue-100 mb-12 leading-relaxed">
                                Fill out the form and our team will get back to you within 24 hours. For urgent inquiries, please call us directly.
                            </p>

                            <div className="space-y-8 relative z-10">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-accent-orange shrink-0 mt-0.5" size={20} />
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-accent-orange text-xs font-bold uppercase tracking-wider mb-1">Head Office</p>
                                            <p className="text-blue-100 text-sm leading-relaxed">{companyInfo.headOffice}</p>
                                        </div>
                                        {companyInfo.branches.map((branch, index) => (
                                            <div key={index}>
                                                <p className="text-accent-orange text-xs font-bold uppercase tracking-wider mb-1">{branch.name}</p>
                                                <p className="text-blue-100 text-sm leading-relaxed">{branch.address}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Phone className="text-accent-orange shrink-0 mt-0.5" size={20} />
                                    <div>
                                        <p className="text-blue-100 text-sm leading-relaxed">{companyInfo.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Mail className="text-accent-orange shrink-0 mt-0.5" size={20} />
                                    <div>
                                        <p className="text-blue-100 text-sm leading-relaxed">{companyInfo.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Clock className="text-accent-orange shrink-0 mt-0.5" size={20} />
                                    <div>
                                        <p className="text-blue-100 text-sm leading-relaxed">Mon - Fri: 8:00 AM - 6:00 PM CST</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-16">
                                <h4 className="font-bold mb-4 text-sm uppercase tracking-widest text-blue-200">Follow Us</h4>
                                <div className="flex gap-4">
                                    <a href={companyInfo.social.linkedin} target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-orange transition-colors">
                                        <Linkedin size={18} />
                                    </a>
                                    <a href={companyInfo.social.facebook} target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-orange transition-colors">
                                        <Facebook size={18} />
                                    </a>
                                    <a href={companyInfo.social.instagram} target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-orange transition-colors">
                                        <Instagram size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div className="lg:w-3/5 p-12 lg:p-16">
                            {status.success ? (
                                <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-2xl text-center">
                                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                    <p>Thank you for reaching out. We have sent a confirmation email to {formData.email}.</p>
                                    <Button
                                        onClick={() => setStatus({ ...status, success: false })}
                                        className="mt-6 bg-green-600 hover:bg-green-700 text-white"
                                    >
                                        Send Another Message
                                    </Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">First Name *</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent-orange transition-colors"
                                                placeholder="John"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Last Name *</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent-orange transition-colors"
                                                placeholder="Doe"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Email *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent-orange transition-colors"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Phone</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent-orange transition-colors"
                                                placeholder="+1 (555) 000-0000"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Service of Interest *</label>
                                        <div className="flex flex-wrap gap-4">
                                            {['Structural', 'MEP', 'BIM / VDC', 'Training'].map((service) => (
                                                <label key={service} className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="service"
                                                        value={service}
                                                        checked={formData.service === service}
                                                        onChange={handleChange}
                                                        className="accent-accent-orange"
                                                        required
                                                    />
                                                    <span className="text-gray-600">{service}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">Message *</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent-orange transition-colors min-h-[100px]"
                                            placeholder="Tell us about your project..."
                                        />
                                    </div>

                                    {status.error && (
                                        <p className="text-red-500 text-sm">{status.error}</p>
                                    )}

                                    <div className="pt-4">
                                        <Button
                                            type="submit"
                                            disabled={status.loading}
                                            size="lg"
                                            className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-full shadow-lg w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {status.loading ? 'Sending...' : 'Send Message'}
                                            {!status.loading && <Send size={18} className="ml-2" />}
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. MAP (Placeholder) */}
            {/* 3. MAP */}
            <section className="h-[450px] w-full bg-gray-100 relative">
                <iframe
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    src="https://maps.google.com/maps?q=Palladium+Business+Hub,+Motera,+Ahmedabad&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                    title="Head Office Location"
                    className="grayscale-0 transition-all duration-700"
                ></iframe>
            </section>

        </div>
    );
}
