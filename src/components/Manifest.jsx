import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Manifest() {
    const container = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);
    const bgRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Parallax Background
            gsap.to(bgRef.current, {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
                y: "20%",
                ease: "none"
            });

            // Split text appearance effect
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 60%",
                    end: "center center",
                    scrub: 1
                }
            });

            tl.from(text1Ref.current, { opacity: 0.1, y: 30 })
                .to(text1Ref.current, { opacity: 0.5, y: 0 })
                .from(text2Ref.current, { opacity: 0, y: 30, scale: 0.95 }, "<")
                .to(text2Ref.current, { opacity: 1, y: 0, scale: 1 });

        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
            {/* Texture / Image Background */}
            <div
                ref={bgRef}
                className="absolute inset-[-10%] w-[120%] h-[120%] z-0 opacity-20 mix-blend-luminosity"
                style={{
                    backgroundImage: "url('/pancracio-rc.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />

            {/* Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-obsidiana via-transparent to-obsidiana z-10"></div>

            <div className="container mx-auto px-6 max-w-5xl relative z-20 text-center">
                <h2 className="flex flex-col gap-8 md:gap-12">
                    <span ref={text1Ref} className="font-sans font-light text-3xl md:text-5xl lg:text-6xl text-pizarra-light tracking-tight">
                        Lo normal es preguntar:<br /> <span className="font-drama italic text-marfil/60">¿qué diseñamos hoy?</span>
                    </span>
                    <span ref={text2Ref} className="font-sans font-bold text-4xl md:text-6xl lg:text-7xl text-marfil tracking-tighter leading-[1.1]">
                        Nosotros preguntamos:<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-champan to-marfil">¿cómo dominamos tu mercado?</span>
                    </span>
                </h2>
            </div>
        </section>
    );
}
