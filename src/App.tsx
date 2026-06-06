import { useEffect } from "react";
import Lenis from "lenis";

import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./sections/Hero";
import { Manifesto } from "./sections/Manifesto";
import { Services } from "./sections/Services";
import { Portfolio } from "./sections/Portfolio";
import { Process } from "./sections/Process";
import { Stats } from "./sections/Stats";
import { About } from "./sections/About";
import { Testimonials } from "./sections/Testimonials";
import { Contact } from "./sections/Contact";
import { CTA, Footer } from "./sections/Footer";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-[#000000] min-h-screen selection:bg-primary selection:text-white">
      <CustomCursor />
      
      {/* Navbar space placeholder */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center pointer-events-none max-w-[1400px] mx-auto w-full">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer group">
          <div className="grid grid-cols-2 gap-[2px] w-6 h-6 rotate-45 group-hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-full bg-[#7C3AED] rounded-sm"></div>
            <div className="w-full h-full bg-[#7C3AED]/60 rounded-full"></div>
            <div className="w-full h-full bg-[#7C3AED]/60 rounded-full"></div>
            <div className="w-full h-full bg-[#7C3AED] rounded-sm"></div>
          </div>
          <span className="text-xl font-display font-medium tracking-wide text-white transition-colors">Orvix</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-1.5 py-1.5 backdrop-blur-md pointer-events-auto shadow-2xl">
          {['Features', 'How It Works', 'About', 'Product', 'Blogs'].map((item) => (
             <button key={item} className="px-5 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all">
                {item}
             </button>
          ))}
        </div>

        <button className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-white/90 hover:scale-105 transition-all pointer-events-auto shadow-[0_0_20px_rgba(255,255,255,0.2)]">
          Get Started
        </button>
      </nav>

      <Hero />
      <Manifesto />
      <Services />
      <Portfolio />
      <Process />
      <Stats />
      <About />
      <Testimonials />
      <Contact />
      <CTA />
      <Footer />
    </main>
  );
}
