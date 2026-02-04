import Link from "next/link";
import Button from "./Button";

export default function Footer() {
    return (
        <footer className="bg-navy text-white pt-24 pb-12 overflow-hidden relative">
            {/* Background Watermark */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none opacity-[0.03]">
                <h1 className="text-[20vw] font-serif leading-none text-white select-none">LUXY</h1>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">

                    {/* Column 1: Brand (Span 4) */}
                    <div className="md:col-span-4 space-y-6">
                        <Link href="/" className="inline-block">
                            <h2 className="font-serif text-3xl font-bold tracking-tighter uppercase relative z-10">
                                Luxy
                                <span className="absolute -bottom-2 lg:-right-4 right-0 text-[10px] font-sans font-light tracking-widest text-taupe normal-case opacity-0 lg:opacity-100">
                                    Est. 2024
                                </span>
                            </h2>
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed max-w-sm font-light">
                            Redefining spaces through integrated design and development.
                            We build not just structures, but legacies.
                        </p>
                    </div>

                    {/* Column 2: Navigation (Span 2) */}
                    <div className="md:col-span-2 md:col-start-6 space-y-6">
                        <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-taupe">Studio</h3>
                        <ul className="space-y-4 text-sm text-white/70 font-light">
                            <li><Link href="/team" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Team</Link></li>
                            <li><Link href="/services" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Services</Link></li>
                            <li><Link href="/experience" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Portfolio</Link></li>
                            <li><Link href="/reviews" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">Reviews</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact (Span 3) */}
                    <div className="md:col-span-3 space-y-6">
                        <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-taupe">Contact</h3>
                        <ul className="space-y-4 text-sm text-white/70 font-light">
                            <li>
                                <a href="mailto:info@luxyinteriors.com" className="hover:text-white transition-colors border-b border-transparent hover:border-white/30 pb-1">
                                    info@luxyinteriors.com
                                </a>
                            </li>
                            <li className="leading-relaxed text-white/50">
                                100 Luxury Lane, Suite 500<br />
                                New York, NY 10012
                            </li>
                            <li>+1 (212) 555-0199</li>
                        </ul>
                    </div>

                    {/* Column 4: Social (Span 2) */}
                    <div className="md:col-span-2 space-y-6">
                        <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-taupe">Social</h3>
                        <div className="flex flex-col space-y-4 text-sm text-white/70 font-light">
                            <a href="#" className="hover:text-white transition-colors">Instagram</a>
                            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                            <a href="#" className="hover:text-white transition-colors">Pinterest</a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/30 uppercase tracking-wider font-medium">
                    <p>&copy; {new Date().getFullYear()} Luxy Design & Development.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Terms of Use</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
