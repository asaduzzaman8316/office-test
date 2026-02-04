"use client";
import { motion } from "framer-motion";
import Button from "./Button";

export default function CtaSection() {
    return (
        <section className="py-32 bg-navy text-cream relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-taupe/5 -skew-x-12 transform origin-top-right translate-x-1/2" />

            <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-serif mb-8 leading-tight"
                >
                    Ready to Build Your Legacy?
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl md:text-2xl font-light text-cream/80 mb-12 max-w-3xl mx-auto"
                >
                    From concept to keys, we are your partners in creating exceptional environments.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-center items-center gap-6"
                >
                    <Button
                        href="/contact"
                        variant="white"
                        className="min-w-[200px]"
                    >
                        Start Your Project
                    </Button>
                    <Button
                        href="/experience"
                        variant="outline"
                        className="text-cream border-cream hover:bg-cream hover:text-navy min-w-[200px]"
                    >
                        View Our Work
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
