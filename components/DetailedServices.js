"use client";
import { motion } from "framer-motion";
import {
    ClipboardDocumentCheckIcon,
    ChartBarIcon,
    BuildingOffice2Icon,
    SwatchIcon,
    GlobeAmericasIcon
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

export default function DetailedServices() {
    const services = [
        {
            title: "Owner's Representation",
            description: "Acting as your dedicated advocate, ensuring your best interests are protected.",
            icon: ClipboardDocumentCheckIcon,
            features: ["Project Financing", "Team Selection", "Contract Negotiation", "Strategic Planning"],
            href: "/experience"
        },
        {
            title: "Project Controls",
            description: "Rigorous management of schedules, budgets, and risks for on-time delivery.",
            icon: ChartBarIcon,
            features: ["Cost Estimating", "Schedule Management", "Risk Mitigation", "Reporting"],
            href: "/experience"
        },
        {
            title: "Interior Architecture",
            description: "Merging aesthetic vision with structural reality to create spaces that define luxury.",
            icon: BuildingOffice2Icon,
            features: ["Space Planning", "Design Development", "Sustainability", "Documentation"],
            href: "/experience"
        },
        {
            title: "FF&E Procurement",
            description: "Global sourcing and logistics for furniture, fixtures, and equipment.",
            icon: SwatchIcon,
            features: ["Global Sourcing", "Custom Fabrication", "Logistics", "Budget Mgmt"],
            href: "/experience"
        },
        {
            title: "Development Strategy",
            description: "Comprehensive advisory for complex real estate development projects.",
            icon: GlobeAmericasIcon,
            features: ["Feasibility Studies", "Site Analysis", "Zoning & Compliance", "Asset Repositioning"],
            href: "/experience"
        }
    ];

    return (
        <section className="py-32 bg-cream relative">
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
                                Our Expertise
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-5xl font-serif text-navy mb-8 leading-tight"
                            >
                                Integrated Capabilities
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-navy/70 leading-relaxed mb-10 font-light"
                            >
                                We simplify the complex process of building luxury environments through a single point of accountability.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <Link
                                    href="/services"
                                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-navy border-b border-navy/20 pb-1 hover:border-navy transition-colors"
                                >
                                    View All Services
                                    <ArrowRightIcon className="w-4 h-4 ml-2" />
                                </Link>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Side: Grid */}
                    <div className="lg:w-2/3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-taupe/20 border border-taupe/20">
                            {/* We use gap-px and bg-color to create the "grid lines" effect */}
                            {services.map((service, idx) => (
                                <ServiceCard key={idx} service={service} index={idx} total={services.length} />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

function ServiceCard({ service, index, total }) {
    // Determine if the item is the last odd one to span full width if needed
    // Actually simpler to just let them flow 2 col. If 5 items, last has empty space or take full?
    // Let's make the last one span 2 cols
    const isLast = index === total - 1 && total % 2 !== 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`
                group relative bg-white p-10 md:p-12
                ${isLast ? 'md:col-span-2' : ''}
                hover:z-10 transition-all duration-500
            `}
        >
            {/* Hover Background - expands from bottom */}
            <div className="absolute inset-0 bg-navy scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out z-0" />

            <div className="relative z-10">
                <div className="mb-6 flex justify-between items-start">
                    <service.icon className="w-10 h-10 text-taupe group-hover:text-white/80 transition-colors duration-500" />
                    <span className="text-xs font-serif text-taupe/50 group-hover:text-white/30 transition-colors">0{index + 1}</span>
                </div>

                <h3 className="text-2xl font-serif text-navy mb-4 group-hover:text-white transition-colors duration-500">
                    {service.title}
                </h3>

                <p className="text-sm text-navy/70 mb-8 leading-relaxed font-light group-hover:text-white/70 transition-colors duration-500">
                    {service.description}
                </p>

                <div className="border-t border-navy/5 group-hover:border-white/10 pt-6 transition-colors duration-500">
                    <ul className="space-y-3">
                        {service.features.map((feature, i) => (
                            <li key={i} className="flex items-center text-[10px] md:text-xs font-bold uppercase tracking-widest text-navy/40 group-hover:text-white/50 transition-colors duration-500">
                                <span className="w-1 h-1 rounded-full bg-taupe mr-3 group-hover:bg-white/50 transition-colors" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    )
}
