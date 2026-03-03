import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Manifest from './components/Manifest'
import Protocol from './components/Protocol'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <div className="noise-overlay"></div>

      <main className="bg-obsidiana text-marfil font-sans w-full min-h-screen relative selection:bg-champan selection:text-obsidiana">
        <Navbar />
        <Hero />
        <Features />
        <Manifest />
        <Protocol />
        <Footer />
      </main>

      {/* Floating WA button fixed at bottom right */}
      <a
        href="https://wa.me/5211234567890?text=Hola%20Pancracio%20RC,%20me%20gustar%C3%ADa%20solicitar%20una%20reuni%C3%B3n"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] z-[100] transition-transform duration-300 hover:-translate-y-2 hover:scale-105"
        aria-label="Contactar vía WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>
    </>
  )
}

export default App
