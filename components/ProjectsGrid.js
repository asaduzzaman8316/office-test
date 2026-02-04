"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const allProjects = [
    {
        id: 1,
        title: "The Osborne Residence",
        category: "Interiors",
        type: "interiors",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2306&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Fifth Avenue Office",
        category: "Development",
        type: "development",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2340&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Hudson Penthouse",
        category: "Interiors",
        type: "interiors",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2340&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Greenwich Townhouse",
        category: "Interiors",
        type: "interiors",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2340&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "SoHo Retail Space",
        category: "Development",
        type: "development",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2301&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Chelsea Loft",
        category: "Interiors",
        type: "interiors",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2340&auto=format&fit=crop"
    }
];

export default function ProjectsGrid() {
    const [filter, setFilter] = useState("all");

    const filtered = filter === "all" ? allProjects : allProjects.filter(p => p.type === filter);

    return (
        <div>
            {/* Filter Tabs */}
            <div className="flex justify-center flex-wrap gap-8 mb-16">
                {["all", "interiors", "development"].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`uppercase text-xs font-bold tracking-widest pb-2 border-b-2 transition-colors ${filter === f ? "border-black text-black" : "border-transparent text-black/40 hover:text-black"}`}
                    >
                        {f === "all" ? "All Projects" : f === "interiors" ? "Luxy Interiors" : "Luxy Design & Dev"}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {filtered.map((project) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={project.id}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4">
                                <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            </div>
                            <h3 className="font-serif text-2xl group-hover:text-taupe transition-colors">{project.title}</h3>
                            <p className="font-sans text-xs uppercase tracking-widest text-black/50">{project.category}</p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
