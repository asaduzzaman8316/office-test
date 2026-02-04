"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Luxy transformed our workspace into a sanctuary of productivity and style. Their attention to detail is unmatched.",
        name: "Sarah Jenkins",
        role: "CEO, Horizon Ventures"
    },
    {
        quote: "The project management was flawless. They handled every complexity with grace and delivered ahead of schedule.",
        name: "Michael Ross",
        role: "Director, Ross Holdings"
    },
    {
        quote: "An absolute pleasure to work with. They understood our vision immediately and elevated it beyond our expectations.",
        name: "Elena Vostrova",
        role: "Private Client"
    }
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-24 bg-black text-white relative overflow-hidden">
            <div className="absolute top-12 left-6 md:left-24 opacity-10 text-taupe">
                <Quote size={120} />
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="min-h-[300px] flex flex-col justify-center items-center"
                    >
                        <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-10 text-cream">
                            "{testimonials[current].quote}"
                        </p>
                        <div className="space-y-2">
                            <p className="font-sans text-sm font-bold uppercase tracking-widest text-taupe">{testimonials[current].name}</p>
                            <p className="font-sans text-xs text-white/50">{testimonials[current].role}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div className="flex justify-center items-center space-x-4 mt-8">
                    <button
                        onClick={prev}
                        className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={next}
                        className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
}
