"use client";
import Button from "./Button";

export default function ContactForm() {
    return (
        <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-black/60">Name</label>
                    <input
                        type="text"
                        className="w-full border-b border-black/20 py-2 focus:outline-none focus:border-black bg-transparent transition-colors font-serif text-lg placeholder-black/30"
                        placeholder="Jane Doe"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-black/60">Email</label>
                    <input
                        type="email"
                        className="w-full border-b border-black/20 py-2 focus:outline-none focus:border-black bg-transparent transition-colors font-serif text-lg placeholder-black/30"
                        placeholder="jane@example.com"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-black/60">Service Interest</label>
                <select className="w-full border-b border-black/20 py-2 focus:outline-none focus:border-black bg-transparent transition-colors font-serif text-lg">
                    <option>Luxy Interiors</option>
                    <option>Luxy Design & Development</option>
                    <option>General Inquiry</option>
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-black/60">Message</label>
                <textarea
                    className="w-full border-b border-black/20 py-2 focus:outline-none focus:border-black bg-transparent transition-colors h-32 resize-none font-serif text-lg placeholder-black/30"
                    placeholder="Tell us about your project..."
                ></textarea>
            </div>

            <Button variant="primary" className="w-full md:w-auto px-12 py-4">Send Message</Button>
        </form>
    )
}
