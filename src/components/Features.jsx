import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer2, Settings, Zap, Clock } from 'lucide-react';
import { cn } from './Navbar';

gsap.registerPlugin(ScrollTrigger);

// Micro-UI 1: Shuffler
function DiagnosticShuffler() {
    const [activeIndex, setActiveIndex] = useState(0);
    // Reversed the array visually to match reading order more naturally if desired, but kept as requested
    const labels = ["Automatización", "Ahorro de horas", "Resultados medibles"];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % labels.length);
        }, 4000); // Increased to 4 seconds to give a clear 1-second pause/delay feel between cycles
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-[250px] w-full bg-obsidiana-light border border-champan/10 rounded-large p-6 relative overflow-hidden flex items-center justify-center">
            {labels.map((label, idx) => {
                const isActive = idx === activeIndex;
                const offset = (idx - activeIndex + labels.length) % labels.length;

                // Create a smoother, elegant vertical shuffling effect
                let transformStr = "translateY(0) scale(1)";
                let opacity = 1;
                let zIndex = 30;

                if (offset === 1) { // Next below
                    transformStr = "translateY(15px) scale(0.95)";
                    opacity = 0.5;
                    zIndex = 20;
                } else if (offset === 2) { // Hidden/Bottom
                    transformStr = "translateY(30px) scale(0.9)";
                    opacity = 0;
                    zIndex = 10;
                }

                return (
                    <div
                        key={idx}
                        className={cn(
                            "absolute w-4/5 p-4 rounded-xl transition-all duration-1000 ease-in-out flex flex-col items-center justify-center gap-2",
                            isActive ? "pointer-events-auto" : "pointer-events-none"
                        )}
                        style={{ transform: transformStr, opacity, zIndex }}
                    >
                        <div className="w-10 h-10 rounded-full bg-champan/10 flex items-center justify-center mb-2">
                            {idx === 0 ? <Clock className="w-5 h-5 text-champan" /> :
                                idx === 1 ? <Settings className="w-5 h-5 text-champan" /> :
                                    <Zap className="w-5 h-5 text-champan" />}
                        </div>
                        <span className="font-sans text-base font-medium text-marfil text-center drop-shadow-md">{label}</span>
                    </div>
                );
            })}
        </div>
    );
}

// Micro-UI 2: Typewriter Telemetry
function TelemetryTypewriter() {
    const [text, setText] = useState("");
    const [messageIndex, setMessageIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const messages = [
        "Optimizando tu embudo...",
        "Generando piezas creativas...",
        "Ajustando conversiones..."
    ];

    useEffect(() => {
        // Disabled old loop logic to prevent maximum depth error
    }, []);

    // Use a reliable interval for the typewriter effect to avoid dependency loop warnings
    useEffect(() => {
        let i = 0;
        let currentM = 0;
        let forward = true;
        let activeStr = "";

        const t = setInterval(() => {
            const target = messages[currentM];
            if (forward) {
                activeStr = target.substring(0, i + 1);
                setText(activeStr);
                i++;
                if (i === target.length) {
                    forward = false;
                    clearInterval(t);
                    setTimeout(() => {
                        // trigger delete
                        let j = target.length;
                        const delT = setInterval(() => {
                            setText(target.substring(0, j - 1));
                            j--;
                            if (j === 0) {
                                clearInterval(delT);
                                currentM = (currentM + 1) % messages.length;
                                forward = true;
                                i = 0;
                            }
                        }, 50);
                    }, 2000);
                }
            }
        }, 100);
        return () => clearInterval(t);
    }, []);


    return (
        <div className="h-[250px] w-full bg-obsidiana-light border border-champan/10 rounded-large p-6 relative overflow-hidden flex flex-col justify-center items-center">
            <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
                <span className="font-data text-xs text-pizarra-light tracking-widest uppercase">Sys.Status</span>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champan opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-champan"></span>
                    </span>
                    <span className="font-data text-[10px] text-champan">EN VIVO</span>
                </div>
            </div>

            <div className="flex w-full mt-4 justify-center">
                <p className="font-data text-marfil text-sm md:text-base text-center">
                    {`>_ `}
                    <span>{text}</span>
                    <span className="animate-pulse bg-champan/70 text-transparent ml-[2px]">|</span>
                </p>
            </div>
        </div>
    );
}

// Micro-UI 3: Scheduler
function ProtocolScheduler() {
    const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
    const tl = useRef();
    const cursorRef = useRef();
    const btnRef = useRef();
    const dayRef = useRef();

    useEffect(() => {
        let ctx = gsap.context(() => {
            tl.current = gsap.timeline({ repeat: -1, repeatDelay: 1 })
                // Approach day M
                .to(cursorRef.current, { x: 85, y: -20, duration: 1, ease: 'power2.inOut' })
                // Click day
                .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
                .to(dayRef.current, { backgroundColor: '#980008', color: '#FAF8F5', duration: 0.1 }, "<")
                .to(cursorRef.current, { scale: 1, duration: 0.1 })
                // Move to save
                .to(cursorRef.current, { x: 180, y: 70, duration: 0.8, ease: 'power2.inOut', delay: 0.2 })
                // Click save
                .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
                .to(btnRef.current, { scale: 0.95, duration: 0.1 }, "<")
                .to(cursorRef.current, { scale: 1, duration: 0.1 })
                .to(btnRef.current, { scale: 1, duration: 0.1 }, "<")
                // Exit and reset
                .to(cursorRef.current, { opacity: 0, x: 250, duration: 0.5, delay: 0.5 })
                .set(dayRef.current, { backgroundColor: 'transparent', color: '#A0A0AA' })
                .set(cursorRef.current, { x: -20, y: 50, opacity: 1 });
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="h-[250px] w-full bg-obsidiana-light border border-champan/10 rounded-large p-6 relative overflow-hidden flex flex-col items-center justify-center">
            <div className="grid grid-cols-7 gap-2 mb-6 w-full max-w-[200px]">
                {days.map((d, i) => (
                    <div
                        key={i}
                        ref={d === 'M' ? dayRef : null}
                        className="aspect-square flex items-center justify-center font-data text-xs rounded border border-pizarra text-pizarra-light"
                    >
                        {d}
                    </div>
                ))}
            </div>

            <div className="flex justify-center w-full max-w-[200px]">
                <div ref={btnRef} className="px-6 py-2 bg-champan/20 text-champan text-xs font-sans rounded border border-champan/40">
                    Guardar
                </div>
            </div>

            {/* Simulated Cursor */}
            <div ref={cursorRef} className="absolute inset-0 pointer-events-none z-50 mt-[80px] ml-12 flex justify-center">
                <MousePointer2 className="w-6 h-6 text-marfil drop-shadow-lg" fill="#FAF8F5" />
            </div>
        </div>
    );
}

export default function Features() {
    const container = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".feature-block", {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-32 bg-obsidiana relative z-20">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="feature-block flex flex-col gap-6 group">
                        <DiagnosticShuffler />
                        <div>
                            <h3 className="font-sans text-2xl tracking-tight mb-2 group-hover:text-champan transition-colors duration-300">Diagnóstico Preciso</h3>
                            <p className="font-sans font-light text-pizarra-light leading-relaxed">Analizamos tu infraestructura de marketing actual. Consolidamos proveedores y evitamos la fuga de presupuesto.</p>
                        </div>
                    </div>

                    <div className="feature-block flex flex-col gap-6 group">
                        <TelemetryTypewriter />
                        <div>
                            <h3 className="font-sans text-2xl tracking-tight mb-2 group-hover:text-champan transition-colors duration-300">Ejecución en Vivo</h3>
                            <p className="font-sans font-light text-pizarra-light leading-relaxed">Nuestra metodología de trabajo es transparente. Observa cómo tus campañas y materiales se optimizan sin intermediarios.</p>
                        </div>
                    </div>

                    <div className="feature-block flex flex-col gap-6 group">
                        <ProtocolScheduler />
                        <div>
                            <h3 className="font-sans text-2xl tracking-tight mb-2 group-hover:text-champan transition-colors duration-300">Protocolo Ágil</h3>
                            <p className="font-sans font-light text-pizarra-light leading-relaxed">Establecemos procesos exactos. Diseñamos, iteramos y fabricamos bajo un solo sistema rítmico e inquebrantable.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
