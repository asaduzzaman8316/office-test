"use client";
import { Palette, Building2, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    {
        title: "Luxy Interiors",
        description: "Interior design & procurement. Curating exceptional spaces that inspire and endure.",
        offerings: [
            "Residential & Commercial Design",
            "FF&E Procurement & Styling",
            "Space Planning & Layouts",
            "Custom Furniture Design"
        ],
        icon: Palette,
        href: "/experience",
        color: "bg-cream",
        textColor: "text-navy",
        borderColor: "border-navy/10",
        iconColor: "text-taupe"
    },
    {
        title: "Luxy Design & Development",
        description: "Project management & development consulting. Bringing complex visions to reality with precision.",
        offerings: [
            "Construction Management",
            "Owner's Representation",
            "Cost Estimation & Budgeting",
            "Schedule & Vendor Management"
        ],
        icon: Building2,
        href: "/experience",
        color: "bg-navy",
        textColor: "text-white",
        borderColor: "border-white/10",
        iconColor: "text-white/80"
    }
];

export default function ServiceSection() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif text-navy mb-6"
                    >
                        Our Expertise
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl font-light text-navy/80 max-w-2xl mx-auto"
                    >
                        Holistic design and development solutions tailored to your unique vision.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service) => (
                        <Link
                            key={service.title}
                            href={service.href}
                            className={`group relative overflow-hidden p-10 md:p-12 min-h-[450px] flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 rounded-sm ${service.color} ${service.textColor}`}
                        >
                            <div className="relative z-10">
                                <service.icon strokeWidth={1} className={`w-12 h-12 mb-8 ${service.iconColor}`} />
                                <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">{service.title}</h2>
                                <p className="font-sans text-lg opacity-80 mb-8 leading-relaxed font-light">{service.description}</p>

                                <ul className="space-y-3 mb-8">
                                    {service.offerings.map((item) => (
                                        <li key={item} className="flex items-center text-sm md:text-base opacity-90 font-light">
                                            <span className="w-1.5 h-1.5 rounded-full bg-current mr-3 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="relative z-10 flex items-center text-xs font-bold uppercase tracking-widest mt-4 group-hover:gap-2 transition-all">
                                <span>Explore Service</span>
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
