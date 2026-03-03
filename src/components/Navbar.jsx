import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for cleaner class merging
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed top-0 w-full z-50 transition-all duration-500 flex justify-center py-6",
            scrolled && "py-4"
        )}>
            <div className={cn(
                "container mx-auto max-w-7xl flex justify-between items-center transition-all duration-500 rounded-full px-6 py-3",
                scrolled ? "bg-marfil/90 backdrop-blur-md border border-obsidiana/10 shadow-lg w-[95%]" : "bg-transparent w-full"
            )}>
                <div className="flex items-center">
                    <img
                        src="/pancracio-rc.png"
                        alt="Pancracio RC Logo"
                        className="h-10 md:h-12 w-auto object-contain transition-transform duration-500"
                    />
                </div>

                <a
                    href="https://wa.me/5211234567890?text=Hola%20Pancracio%20RC,%20me%20gustar%C3%ADa%20solicitar%20una%20reuni%C3%B3n"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                        "group relative px-6 py-2.5 rounded-full overflow-hidden transition-all duration-300 hover:scale-[1.03]",
                        scrolled ? "bg-obsidiana text-marfil" : "bg-champan/10 text-marfil border border-champan/30 hover:border-champan"
                    )}
                >
                    {/* Magnet / Slide layer */}
                    <div className={cn(
                        "absolute inset-0 w-full h-full transform -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0 z-0",
                        scrolled ? "bg-[#25D366]" : "bg-champan"
                    )}></div>

                    <span className="relative z-10 flex items-center gap-2 font-medium text-sm lg:text-base group-hover:text-obsidiana transition-colors duration-300">
                        Hablemos <MessageCircle className="w-4 h-4" />
                    </span>
                </a>
            </div>
        </nav>
    );
}
