"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function TeamPage() {
    const team = [
        {
            name: "Sarah Jenkins",
            role: "Lead Interior Designer",
            bio: "With over 15 years of experience in luxury residential and commercial design, Sarah brings a refined eye for detail and a passion for creating emotive spaces.",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop"
        },
        {
            name: "Michael Chen",
            role: "Senior Project Manager",
            bio: "Michael specializes in complex development projects, ensuring rigorous adherence to timelines and budgets without compromising on quality or safety.",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop"
        },
        {
            name: "Elena Rodriguez",
            role: "Architectural Consultant",
            bio: "Elena bridges the gap between structural integrity and aesthetic vision, providing critical insights that elevate every Luxy project.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2661&auto=format&fit=crop"
        }
    ];

    return (
        <>
            <Navbar />
            <main className="bg-cream min-h-screen pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-20 max-w-3xl mx-auto"
                    >
                        <h1 className="text-5xl font-serif text-navy mb-6">Our Team</h1>
                        <p className="text-xl font-light text-navy/80">
                            Meet the visionaries behind Luxy. A collective of designers, architects, and managers dedicated to excellence.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="relative h-[400px] mb-6 overflow-hidden bg-taupe/20">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                                    />
                                </div>
                                <h3 className="text-2xl font-serif text-navy mb-1">{member.name}</h3>
                                <p className="text-xs font-bold uppercase tracking-widest text-taupe mb-4">{member.role}</p>
                                <p className="text-navy/70 font-light leading-relaxed">{member.bio}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
