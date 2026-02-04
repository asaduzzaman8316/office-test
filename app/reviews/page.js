"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { StarIcon } from "@heroicons/react/24/solid";

const allReviews = [
    {
        id: 1,
        author: "James & Sarah Peterson",
        role: "Private Residence Owners",
        content: "Luxy transformed our dated property into a modern sanctuary. Their attention to detail in the procurement phase was outstanding.",
        rating: 5,
    },
    {
        id: 2,
        author: "Marcus Thorne",
        role: "CEO, Horizon Tech",
        content: "We hired Luxy for our new HQ build-out. They managed the entire construction process flawlessy, keeping us under budget and ahead of schedule.",
        rating: 5,
    },
    {
        id: 3,
        author: "Elena V.",
        role: "Boutique Hotel Manager",
        content: "The aesthetic sensibility Luxy brings is unmatched. Our guests constantly compliment the interior design. Truly a 5-star experience.",
        rating: 5,
    },
    {
        id: 4,
        author: "David Chen",
        role: "Real Estate Developer",
        content: "A partner you can trust. Transparency was key for us, and Luxy delivered on every promise. The project management tools they use are top-tier.",
        rating: 5,
    }
];

export default function ReviewsPage() {
    return (
        <>
            <Navbar />
            <main className="bg-cream min-h-screen pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-20"
                    >
                        <h1 className="text-5xl font-serif text-navy mb-6">Client Reviews</h1>
                        <p className="text-xl font-light text-navy/80 max-w-2xl mx-auto">
                            Don't just take our word for it. Hear from the clients who have built their dreams with us.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {allReviews.map((review, index) => (
                            <motion.div
                                key={review.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-10 border border-taupe/20 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex text-[#C5A265] mb-6">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <StarIcon key={i} className="w-5 h-5" />
                                    ))}
                                </div>
                                <p className="text-navy/80 font-serif text-lg leading-relaxed mb-8 italic">
                                    "{review.content}"
                                </p>
                                <div>
                                    <h4 className="font-bold text-navy">{review.author}</h4>
                                    <p className="text-taupe text-sm uppercase tracking-wider">{review.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
