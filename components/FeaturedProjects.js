"use client";
import Link from "next/link";
import Image from "next/image";

const projects = [
    {
        title: "The Osborne Residence",
        category: "Interiors",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2306&auto=format&fit=crop",
        href: "/experience"
    },
    {
        title: "Fifth Avenue Office",
        category: "Development",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2340&auto=format&fit=crop",
        href: "/experience"
    },
    {
        title: "Hudson Penthouse",
        category: "Interiors",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2340&auto=format&fit=crop",
        href: "/experience"
    }
];

export default function FeaturedProjects() {
    return (
        <section className="py-24 bg-cream">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="font-serif text-4xl md:text-5xl font-medium">Selected Works</h2>
                    <Link
                        href="/experience"
                        className="hidden md:block text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-taupe hover:border-taupe transition-colors"
                    >
                        View All Projects
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <Link key={project.title} href={project.href} className="group block">
                            <div className="relative aspect-[4/5] overflow-hidden bg-gray-200 mb-6">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <h3 className="font-serif text-2xl mb-1 group-hover:text-taupe transition-colors">{project.title}</h3>
                            <p className="font-sans text-xs uppercase tracking-widest text-black/60">{project.category}</p>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 md:hidden text-center">
                    <Link href="/experience" className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1">
                        View All Projects
                    </Link>
                </div>
            </div>
        </section>
    );
}
