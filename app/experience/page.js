"use client";
import ProjectsGrid from "@/components/ProjectsGrid";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Experience() {
    return (
        <>
            <Navbar />
            <div className="bg-white pt-32 pb-24 px-6 md:px-12 min-h-screen">
                <header className="max-w-4xl mx-auto mb-24 text-center">
                    <h1 className="font-serif text-5xl md:text-6xl mb-8">Our Experience</h1>
                    <p className="font-sans text-lg text-black/70 leading-relaxed max-w-2xl mx-auto">
                        From luxury residential interiors to complex commercial developments,
                        Luxy delivers excellence through every phase of the project lifecycle.
                    </p>
                </header>

                <ProjectsGrid />

                <section className="mt-32 border-t border-black/10 pt-24 max-w-5xl mx-auto">
                    <h2 className="font-serif text-4xl mb-16 text-center">Our Approach</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div>
                            <span className="block text-6xl font-serif text-taupe/40 mb-6">01</span>
                            <h3 className="font-bold uppercase text-xs tracking-widest mb-4">Design & Concept</h3>
                            <p className="text-black/60 text-sm leading-relaxed">We begin with a deep dive into your vision, curating a concept that blends aesthetics with functionality to create a unique narrative for your space.</p>
                        </div>
                        <div>
                            <span className="block text-6xl font-serif text-taupe/40 mb-6">02</span>
                            <h3 className="font-bold uppercase text-xs tracking-widest mb-4">Planning & Procurement</h3>
                            <p className="text-black/60 text-sm leading-relaxed">Meticulous planning and global procurement ensure every detail is accounted for. We handle the logistics so you can focus on the excitement.</p>
                        </div>
                        <div>
                            <span className="block text-6xl font-serif text-taupe/40 mb-6">03</span>
                            <h3 className="font-bold uppercase text-xs tracking-widest mb-4">Execution & Delivery</h3>
                            <p className="text-black/60 text-sm leading-relaxed">Seamless execution and project management bring the design to life. We oversee contractors and installation for a flawless reveal.</p>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    )
}
