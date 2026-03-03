import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from './Navbar';

gsap.registerPlugin(ScrollTrigger);

const ArchiveCard = ({ title, description, index, total, children, isDark = true }) => {
    return (
        <div className="panel w-full h-screen sticky top-0 flex items-center justify-center p-6 origin-top overflow-hidden">
            <div className={cn(
                "w-full max-w-6xl h-[85vh] rounded-xlarge p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center justify-between border shadow-2xl transition-all duration-300 relative overflow-hidden",
                isDark
                    ? "bg-obsidiana-card border-champan/10"
                    : "bg-marfil border-obsidiana/10 text-obsidiana"
            )}>
                {/* Content Side */}
                <div className="flex-1 z-10">
                    <div className={cn(
                        "font-data text-sm tracking-widest mb-6 uppercase",
                        isDark ? "text-champan" : "text-obsidiana/60"
                    )}>
                        0{index + 1} // FASE DEL PROTOCOLO
                    </div>
                    <h2 className={cn(
                        "font-sans text-4xl md:text-5xl lg:text-7xl tracking-tighter mb-8 leading-[0.9]",
                        isDark ? "text-marfil" : "text-obsidiana"
                    )}>
                        {title}
                    </h2>
                    <p className={cn(
                        "font-serif text-lg md:text-xl font-light max-w-lg leading-relaxed",
                        isDark ? "text-pizarra-light" : "text-obsidiana/80"
                    )}>
                        {description}
                    </p>
                </div>

                {/* Animation Side */}
                <div className="flex-1 w-full h-[300px] md:h-full relative flex items-center justify-center z-0">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default function Protocol() {
    const container = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const panels = gsap.utils.toArray('.panel');

            panels.forEach((panel, i) => {
                // We do not scale the last panel when scrolling past it
                if (i !== panels.length - 1) {
                    gsap.to(panel.querySelector('div'), {
                        scale: 0.9,
                        opacity: 0.5,
                        filter: 'blur(20px)',
                        ease: "none",
                        scrollTrigger: {
                            trigger: panel,
                            start: "top top", // When this panel hits the top
                            endTrigger: panels[i + 1], // Until the next panel hits the top
                            end: "top top",
                            scrub: true,
                        }
                    });
                }
            });

            // Infinite rotate for gear/helix
            gsap.to(".gear-rotate", {
                rotation: 360,
                duration: 20,
                repeat: -1,
                ease: "linear"
            });

            // Simple EKG pulse
            gsap.to(".ekg-pulse", {
                scaleY: 1.5,
                opacity: 0.8,
                duration: 0.5,
                yoyo: true,
                repeat: -1,
                ease: "power1.inOut"
            });

            // Laser scan
            gsap.to(".laser-scan", {
                y: "100%",
                duration: 2,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut"
            });

        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative bg-obsidiana pb-32">
            <div className="container mx-auto px-6 mb-24 max-w-7xl pt-32">
                <h2 className="font-sans text-4xl md:text-6xl text-marfil tracking-tight">El Protocolo.</h2>
                <p className="font-sans text-pizarra-light text-xl mt-4">Un sistema inquebrantable de tres fases.</p>
            </div>

            {/* Phase 1: Conceptualization (Double Helix / Gear style) */}
            <ArchiveCard
                index={0}
                title={<><span className="font-drama italic text-champan pr-2">Ingeniería</span>Creativa</>}
                description="No dependemos de la inspiración divagante. Sistematizamos la creatividad para concebir campañas robustas que resuelven problemas reales."
                isDark={true}
            >
                <svg viewBox="0 0 200 200" className="w-64 h-64 gear-rotate opacity-60">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#FAF8F5" strokeWidth="1" strokeDasharray="4 8" />
                    <circle cx="100" cy="100" r="50" fill="none" stroke="#980008" strokeWidth="2" strokeDasharray="10 5" />
                    <path d="M100 20 L100 180 M20 100 L180 100 M45 45 L155 155 M45 155 L155 45" stroke="#FAF8F5" strokeWidth="0.5" strokeOpacity="0.3" />
                </svg>
            </ArchiveCard>

            {/* Phase 2: Design and Iteration (Laser grid scan) */}
            <ArchiveCard
                index={1}
                title={<>Precisión<br /><span className="font-drama italic text-obsidiana/60">Pixel-Perfect</span></>}
                description="Ejecución técnica sin concesiones. Cada activo visual es renderizado bajo estándares editoriales de alta gama."
                isDark={false}
            >
                <div className="w-full h-full max-w-[300px] max-h-[300px] border border-obsidiana/20 relative overflow-hidden bg-obsidiana/[0.02]">
                    {/* Grid lines */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0D0D1211_1px,transparent_1px),linear-gradient(to_bottom,#0D0D1211_1px,transparent_1px)] bg-[size:1rem_1rem]"></div>
                    {/* Laser */}
                    <div className="laser-scan absolute top-0 left-0 w-full h-1 bg-champan shadow-[0_0_15px_#980008]"></div>
                </div>
            </ArchiveCard>

            {/* Phase 3: Final Production (EKG Waveform pulse) */}
            <ArchiveCard
                index={2}
                title={<>Impresión<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-champan to-marfil">Absoluta</span></>}
                description="Control total sobre el sustrato final. Eliminamos intermediarios para garantizar que la calidad imaginada sea la calidad entregada."
                isDark={true}
            >
                <svg viewBox="0 0 300 100" className="w-full h-auto max-w-[400px]">
                    <polyline
                        points="0,50 50,50 60,30 70,70 80,10 90,90 100,50 300,50"
                        fill="none"
                        stroke="#980008"
                        strokeWidth="3"
                        className="ekg-pulse drop-shadow-[0_0_8px_rgba(152,0,8,0.6)]"
                    />
                    <circle cx="80" cy="10" r="4" fill="#FAF8F5" className="animate-pulse" />
                </svg>
            </ArchiveCard>
        </section>
    );
}
