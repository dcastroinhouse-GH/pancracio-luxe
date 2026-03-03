import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MessageCircle } from 'lucide-react';

export default function Hero() {
    const container = useRef(null);

    useEffect(() => {
        // Standard robust GSAP context for React
        let ctx = gsap.context(() => {
            // Fade-up animation (Staggered)
            gsap.from(".hero-reveal", {
                y: 40,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power3.out",
                delay: 0.2
            });

            // Separate animation for the dramatic italic text
            gsap.from(".hero-drama", {
                scale: 0.9,
                opacity: 0,
                duration: 1.5,
                ease: "power2.out",
                delay: 0.6
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={container}
            className="relative min-h-[100dvh] w-full flex items-end pb-24 lg:pb-32 overflow-hidden bg-obsidiana"
        >
            {/* Background Image Setup (using local image provided by the user) */}
            <div
                className="absolute inset-0 w-full h-full z-0 opacity-40 mix-blend-luminosity"
                style={{
                    backgroundImage: "url('/hero-bg.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />

            {/* Heavy gradient overlay to ensure text contrast at bottom-left */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidiana via-obsidiana/80 to-transparent z-10"></div>

            <div className="container mx-auto px-6 max-w-7xl relative z-20">
                <div className="max-w-4xl pt-32">
                    {/* Badge */}
                    <div className="hero-reveal font-data text-xs md:text-sm text-champan uppercase tracking-[0.2em] mb-6 inline-block border border-champan/30 px-4 py-1.5 rounded-sm bg-obsidiana/50 backdrop-blur-sm">
                        Agencia de Publicidad Integral
                    </div>

                    {/* Headline - "Naturaleza es el Algoritmo" format matched for advertising */}
                    <h1 className="flex flex-col gap-2 md:gap-0 font-sans text-5xl md:text-7xl lg:text-8xl tracking-tight text-marfil leading-[0.9] mb-8">
                        <span className="hero-reveal font-bold">Concepto perfecto.</span>
                        <span className="hero-drama font-drama italic text-transparent bg-clip-text bg-gradient-to-r from-champan to-marfil/70 py-4">
                            Impresión exacta.
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="hero-reveal font-sans text-pizarra-light text-lg md:text-xl lg:text-2xl max-w-2xl font-light leading-relaxed mb-12">
                        Centralizamos todo tu proceso publicitario. Eliminamos cuellos de botella entre proveedores para maximizar la eficiencia y proteger tu inversión.
                    </p>

                    {/* CTA Group */}
                    <div className="hero-reveal flex gap-4 items-center">
                        {/* WhatsApp CTA */}
                        <a
                            href="https://wa.me/5211234567890?text=Hola%20Pancracio%20RC,%20me%20gustar%C3%ADa%20solicitar%20una%20reuni%C3%B3n"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative px-8 py-4 bg-marfil text-obsidiana rounded-full overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
                        >
                            <div className="absolute inset-0 w-full h-full transform translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 z-0 bg-[#25D366]"></div>
                            <span className="relative z-10 flex items-center gap-3 font-semibold text-lg transition-colors group-hover:text-marfil">
                                Solicitar Diagnóstico <MessageCircle className="w-5 h-5" />
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
