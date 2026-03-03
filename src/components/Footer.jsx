import { MessageCircle } from 'lucide-react';
import { cn } from './Navbar';

export default function Footer() {
    return (
        <div className="bg-obsidiana pt-24">
            {/* Pricing Section */}
            <section className="container mx-auto px-6 max-w-7xl mb-32 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl text-marfil tracking-tight mb-4">Inversión y Escalabilidad</h2>
                    <p className="font-sans text-pizarra-light text-lg md:text-xl">Transparencia absoluta en nuestra estructura de costos.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {/* Plan 1 */}
                    <div className="p-8 rounded-xl border border-champan/10 bg-obsidiana-light transition-transform hover:-translate-y-2">
                        <h3 className="font-sans text-2xl text-marfil mb-2">Kickoff</h3>
                        <p className="font-data text-sm text-champan mb-6 uppercase">Diagnóstico Inicial</p>
                        <p className="font-sans font-light text-pizarra-light mb-8">Auditoría completa de tus activos digitales e impresos. Identificación inmediata de cuellos de botella.</p>
                        <a
                            href="https://wa.me/5211234567890?text=Me%20interesa%20el%20plan%20Kickoff"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center py-3 rounded border border-champan/30 text-marfil hover:bg-champan/10 transition-colors"
                        >
                            Agendar Valoración
                        </a>
                    </div>

                    {/* Plan 2: Highlighted (Musgo green to match aesthetics conceptually, using Champan to fit Preset B perfectly) */}
                    <div className="p-10 rounded-2xl border-2 border-champan bg-[#1A1A1A] transform md:scale-105 shadow-[0_0_40px_rgba(201,168,76,0.15)] relative z-20">
                        <div className="absolute top-0 right-0 bg-champan text-obsidiana text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl uppercase tracking-wider">Recomendado</div>
                        <h3 className="font-sans text-3xl text-marfil mb-2">Ecosistema</h3>
                        <p className="font-data text-sm text-champan mb-6 uppercase">Gestión Integral</p>
                        <p className="font-sans font-light text-pizarra-light mb-8">Diseño, branding, desarrollo web y producción impresa bajo un mismo techo. Cero intermediarios, máxima velocidad.</p>
                        <a
                            href="https://wa.me/5211234567890?text=Me%20interesa%20el%20plan%20Ecosistema"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center py-4 rounded bg-champan text-obsidiana font-bold hover:bg-champan/90 transition-colors"
                        >
                            Desplegar Sistema
                        </a>
                    </div>

                    {/* Plan 3 */}
                    <div className="p-8 rounded-xl border border-champan/10 bg-obsidiana-light transition-transform hover:-translate-y-2">
                        <h3 className="font-sans text-2xl text-marfil mb-2">Expansión</h3>
                        <p className="font-data text-sm text-champan mb-6 uppercase">Escala Corporativa</p>
                        <p className="font-sans font-light text-pizarra-light mb-8">Para corporativos que requieren producción masiva, empaque estructurado y campañas continuas de alto rendimiento.</p>
                        <a
                            href="https://wa.me/5211234567890?text=Me%20interesa%20el%20plan%20Expansión"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center py-3 rounded border border-champan/30 text-marfil hover:bg-champan/10 transition-colors"
                        >
                            Consultoría Privada
                        </a>
                    </div>
                </div>
            </section>

            {/* Actual Footer */}
            <footer className="bg-[#050508] pt-20 pb-10 rounded-t-[3rem] border-t border-champan/10 relative z-20">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
                        <div>
                            <img
                                src="/pancracio-rc.png"
                                alt="Pancracio RC Logo"
                                className="h-12 w-auto object-contain mb-6"
                            />
                            <p className="text-pizarra-light max-w-xs font-light">Agencia de publicidad premium. Diseño, desarrollo y producción sin fisuras.</p>
                        </div>

                        <div className="flex flex-col gap-4 text-center md:text-right">
                            <a href="#" className="text-marfil hover:text-champan transition-colors font-sans font-light">Servicios</a>
                            <a href="#" className="text-marfil hover:text-champan transition-colors font-sans font-light">Casos de Estudio</a>
                            <a href="#" className="text-marfil hover:text-champan transition-colors font-sans font-light">Manifiesto</a>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-obsidiana-light/50">
                        <p className="text-pizarra-light/50 text-sm mb-4 md:mb-0">© 2026 Pancracio RC. Todos los derechos reservados.</p>

                        {/* System Status Indicator (Rule 2.F) */}
                        <div className="flex items-center gap-3 bg-obsidiana-light/30 px-4 py-2 rounded-full border border-champan/10">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]"></span>
                            </span>
                            <span className="text-xs font-data text-pizarra-light uppercase tracking-widest">Sistema Operativo / Activo</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
