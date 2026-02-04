"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceSection from "@/components/ServiceSection";
import ProcessSection from "@/components/ProcessSection";
import { motion } from "framer-motion";

export default function ServicesPage() {
    return (
        <>
            <Navbar />
            <main className="bg-white min-h-screen pt-24">
                <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-serif text-navy mb-6"
                    >
                        Our Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl font-light text-navy/80 max-w-2xl mx-auto"
                    >
                        Comprehensive design and development solutions tailored to your unique needs.
                    </motion.p>
                </div>

                {/* Reuse the ServiceSection component but arguably we could make a unique one. 
             For now, reusing ensures consistency with the home page as requested. */}
                <ServiceSection />
                <ProcessSection />
            </main>
            <Footer />
        </>
    );
}
