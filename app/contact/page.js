import ContactForm from "@/components/ContactForm";

export const metadata = {
    title: "Contact | Luxy Design & Development",
    description: "Book a consultation or get in touch with Luxy.",
};

export default function Contact() {
    return (
        <div className="bg-white min-h-screen pt-32 pb-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                {/* Left: Info */}
                <div>
                    <h1 className="font-serif text-5xl md:text-6xl mb-8">Get in Touch</h1>
                    <p className="font-sans text-lg text-black/70 mb-12 max-w-md">
                        Ready to start your project? Book a consultation or leave us a message.
                    </p>

                    <div className="space-y-8 mb-16">
                        <div>
                            <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-2 text-taupe">Email</h3>
                            <a href="mailto:info@luxyinteriors.com" className="font-serif text-2xl hover:text-taupe transition-colors">info@luxyinteriors.com</a>
                        </div>
                        <div>
                            <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-2 text-taupe">Phone</h3>
                            <p className="font-serif text-2xl">+1 (555) 123-4567</p>
                        </div>
                        <div>
                            <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-2 text-taupe">Office</h3>
                            <p className="font-serif text-2xl leading-relaxed">123 Design Avenue<br />New York, NY 10012</p>
                        </div>
                    </div>

                    {/* Calendar Placeholder */}
                    <div className="p-8 bg-cream border border-black/5">
                        <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-4">Book a Consultation</h3>
                        <p className="mb-6 text-sm text-black/60">Select a time from our calendar to speak with a consultant.</p>
                        <div className="w-full h-64 bg-white flex items-center justify-center border border-dashed border-black/10 text-black/40 text-sm">
                            [Calendar Widget Placeholder]
                        </div>
                    </div>
                </div>

                {/* Right: Form */}
                <div className="bg-white lg:pt-12">
                    <ContactForm />
                </div>
            </div>
        </div>
    )
}
