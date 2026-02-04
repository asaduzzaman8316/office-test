"use client";
import { motion } from "framer-motion";
import Button from "./Button";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[700px] flex overflow-hidden">
            {/* Left Content Side - Navy Background */}
            <div className="w-full lg:w-1/2 bg-[#0F172A] flex items-center justify-center lg:justify-end px-6 lg:px-16 pt-20 relative z-20">
                <div className="max-w-xl w-full text-left">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] font-medium leading-[1.15] mb-6 text-white"
                    >
                        Luxy: <span className="text-white/90">Design, Development &</span> <br />
                        <span className="italic font-light">Project Management</span> Excellence
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="font-sans text-lg text-white/70 font-light tracking-wide mb-10 max-w-md"
                    >
                        Two specialized services under one premium consulting firm. We bring vision to reality with precision and elegance.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Button href="/experience" className="bg-[#C5A265] text-white border-[#C5A265] hover:bg-[#B08D55] hover:border-[#B08D55] px-8 py-3 uppercase text-xs tracking-widest">
                            Learn More
                        </Button>
                        <Button
                            href="/contact"
                            variant="outline"
                            className="text-white border-white/30 hover:bg-white hover:text-black hover:border-white px-8 py-3 uppercase text-xs tracking-widest"
                        >
                            Book a Consultation
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Right Image Side */}
            <div className="hidden lg:block w-1/2 h-full relative">
                <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
                    alt="Luxury Interior Office"
                    fill
                    priority
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
                />
                <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* Mobile Background Image (Optional override for small screens if needed) */}
            <div className="lg:hidden absolute inset-0 z-0 opacity-20">
                <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
                    alt="Luxury Interior Office"
                    fill
                    className="object-cover grayscale"
                />
            </div>
        </section>
    );
}
