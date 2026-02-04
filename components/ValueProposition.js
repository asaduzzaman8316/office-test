"use client";
import { motion } from "framer-motion";
import {
    ChartBarIcon,
    UserGroupIcon,
    ScaleIcon
} from "@heroicons/react/24/outline";

const values = [
    {
        title: "Results Oriented",
        description: "We define success by your metrics. Our rigorous project controls ensure timelines are met, budgets are respected, and quality is never compromised.",
        icon: ChartBarIcon,
    },
    {
        title: "Client-Centric Focus",
        description: "Your vision is our blueprint. We operate as your dedicated advocate, offering concierge-level service and transparent communication at every stage.",
        icon: UserGroupIcon,
    },
    {
        title: "Balanced Perspective",
        description: "By integrating design flair with construction discipline, we eliminate friction and deliver projects that are both beautiful and buildable.",
        icon: ScaleIcon,
    },
];

export default function ValueProposition() {
    return (
        <section className="py-24 bg-cream/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="uppercase tracking-widest text-sm font-sans text-taupe mb-4 block"
                    >
                        Our Promise
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-serif text-navy"
                    >
                        Excellence in Every Detail
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {values.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="text-center"
                        >
                            <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg text-taupe">
                                <item.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-serif text-navy mb-4 font-medium">
                                {item.title}
                            </h3>
                            <p className="text-navy/70 leading-relaxed font-light">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
