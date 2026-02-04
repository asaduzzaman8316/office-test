"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Consultation",
        description: "We begin by understanding your vision, requirements, and business goals to tailor a bespoke strategy.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
    },
    {
        id: 2,
        title: "Design & Plan",
        description: "Our team crafts detailed architectural and interior designs, ensuring aesthetics meet functionality.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80",
    },
    {
        id: 3,
        title: "Development",
        description: "We manage the entire construction process, coordinating with top-tier vendors and ensuring quality.",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80",
    },
    {
        id: 4,
        title: "Delivery",
        description: "Final walkthroughs and seamless handover, ensuring your space is ready for immediate success.",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80",
    },
];

export default function ProcessSection() {
    return (
        <section className="py-32 bg-cream relative border-t border-navy/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Left Side: Sticky Header */}
                    <div className="lg:w-1/3">
                        <div className="sticky top-32">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="block text-xs font-bold uppercase tracking-widest text-taupe mb-4"
                            >
                                How We Work
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-5xl font-serif text-navy mb-8 leading-tight"
                            >
                                The Luxy Standard
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-navy/70 leading-relaxed mb-10 font-light"
                            >
                                A seamless, integrated approach to design and development, ensuring transparency and excellence at every step.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-navy border-b border-navy/20 pb-1 hover:border-navy transition-colors"
                                >
                                    Start Your Project
                                    <ArrowRightIcon className="w-4 h-4 ml-2" />
                                </Link>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Side: Grid */}
                    <div className="lg:w-2/3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-taupe/20 border border-taupe/20">
                            {steps.map((step, index) => (
                                <StepCard key={step.id} step={step} index={index} />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

function StepCard({ step, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white p-8 md:p-10 min-h-[400px] hover:z-10 transition-all duration-500 flex flex-col"
        >
            {/* Hover Background - expands from bottom */}
            <div className="absolute inset-0 bg-navy scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out z-0" />

            <div className="relative z-10 flex flex-col h-full">
                {/* Image Container */}
                <div className="relative w-full h-48 mb-8 overflow-hidden bg-gray-100">
                    <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Number Overlay */}
                    <div className="absolute top-0 right-0 bg-cream px-4 py-2">
                        <span className="text-lg font-serif text-taupe">0{step.id}</span>
                    </div>
                </div>

                <h3 className="text-2xl font-serif text-navy mb-4 group-hover:text-white transition-colors duration-500">
                    {step.title}
                </h3>

                <p className="text-sm text-navy/70 mb-4 leading-relaxed font-light group-hover:text-white/70 transition-colors duration-500">
                    {step.description}
                </p>
            </div>
        </motion.div>
    );
}
