"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Button from "./Button";

export default function AboutSection() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[600px] w-full"
                    >
                        <div className="absolute inset-0 bg-taupe/10 transform -translate-x-4 translate-y-4 -z-10" />
                        <Image
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop"
                            alt="Luxy Team Architect"
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    {/* Text Side */}
                    <div className="lg:pl-10">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="uppercase tracking-widest text-sm font-sans text-taupe mb-4 block"
                        >
                            Who We Are
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-serif mb-8 text-navy leading-tight"
                        >
                            Architecting Dreams into Reality
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6 text-lg font-light text-navy/80 mb-10"
                        >
                            <p>
                                At Luxy, we bridge the gap between visionary design and precise execution.
                                As a dual-specialty firm, we combine <strong>Luxy Interiors</strong> and
                                <strong> Luxy Design & Development</strong> to offer a holistic approach to
                                building premium spaces.
                            </p>
                            <p>
                                Whether revitalizing a corporate headquarters or curating a luxury boutique,
                                our team is dedicated to the ultimate client experience—delivering
                                projects on time, on budget, and beyond expectations.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <Button href="/about" variant="dark">
                                Meet The Team
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
