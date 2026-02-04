import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Button({ children, href, variant = "primary", className, ...props }) {
    const baseStyles = "inline-flex items-center justify-center px-8 py-3 text-xs font-bold transition-all duration-300 ease-out uppercase tracking-[0.2em] border active:scale-95";

    const variants = {
        primary: "bg-black text-white border-black hover:bg-taupe hover:border-taupe hover:text-white",
        outline: "bg-transparent text-black border-black hover:bg-black hover:text-white",
        ghost: "bg-transparent text-black border-transparent hover:text-taupe",
        white: "bg-white text-black border-white hover:bg-cream hover:border-cream"
    };

    if (href) {
        return (
            <Link href={href} className={cn(baseStyles, variants[variant], className)} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button className={cn(baseStyles, variants[variant], className)} {...props}>
            {children}
        </button>
    );
}
