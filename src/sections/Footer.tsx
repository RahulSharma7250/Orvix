import { motion } from "motion/react";
import { MoveRight, ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const floatingVariants: any = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: (custom: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut", delay: custom * 0.2 }
    })
  };

  return (
    <section className="relative pt-32 pb-[24rem] bg-[#000000] overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
      {/* Background glowing Arcs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.8, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-x-0 top-0 h-64 flex justify-center pointer-events-none"
      >
        <div className="w-[150%] h-[200%] border-b border-white/20 block rounded-[100%] shadow-[0_40px_100px_rgba(168,85,247,0.3)]" style={{ marginTop: '-40%' }} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        className="absolute inset-x-0 bottom-0 h-64 flex justify-center pointer-events-none"
      >
        <div className="w-[150%] h-[200%] border-t border-[#A855F7]/50 block rounded-[100%] shadow-[0_-40px_100px_rgba(168,85,247,0.4)] relative" style={{ marginBottom: '-40%' }}>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto group flex items-center gap-4 bg-gradient-to-r from-primary to-purple-600 hover:from-purple-500 hover:to-primary transition-all text-white py-3 pl-8 pr-3 rounded-full font-semibold shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:shadow-[0_0_60px_rgba(168,85,247,0.8)]"
          >
            <span className="uppercase tracking-widest text-sm font-bold">Get started</span>
            <div className="bg-white text-black p-3 rounded-full group-hover:rotate-[-45deg] transition-transform duration-300">
              <ArrowRight className="w-5 h-5 flex-shrink-0" />
            </div>
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 text-center flex flex-col items-center max-w-[800px] px-6"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs text-white/80 font-medium tracking-widest uppercase">Start a Project</span>
        </motion.div>

        <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl lg:text-[7rem] font-display font-medium tracking-tight leading-[0.95] mb-8 uppercase">
          Let's Turn Ideas<br />
          <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>Into Experiences</span>
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 text-xl max-w-xl mb-12 font-sans font-light leading-relaxed">
          We create clear, thoughtful, and human-centered digital experiences that help brands connect meaningfully with their audience.
        </motion.p>
      </motion.div>

      {/* Floating Image Mini-Cards */}
      <motion.div
        custom={1} variants={floatingVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="absolute left-[10%] lg:left-[15%] top-[20%] lg:top-[25%] hidden sm:block opacity-80 hover:opacity-100 transition-opacity z-20"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="w-32 md:w-48 h-24 md:h-32 rounded-[1.5rem] overflow-hidden rotate-[-6deg] shadow-2xl border border-white/10 relative"
        >
          <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-500" />
          <div className="absolute inset-0 bg-[#A855F7] mix-blend-multiply opacity-60 hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
        </motion.div>
      </motion.div>

      <motion.div
        custom={2} variants={floatingVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="absolute right-[10%] lg:right-[15%] top-[15%] lg:top-[20%] hidden sm:block opacity-80 hover:opacity-100 transition-opacity z-20"
      >
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
          className="w-28 md:w-40 h-20 md:h-28 rounded-[1.5rem] overflow-hidden rotate-[8deg] shadow-2xl border border-white/10 relative"
        >
          <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80" alt="Meeting" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-50 hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
        </motion.div>
      </motion.div>

      <motion.div
        custom={3} variants={floatingVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="absolute left-[15%] lg:left-[20%] bottom-[25%] lg:bottom-[30%] hidden sm:block opacity-80 hover:opacity-100 transition-opacity z-20"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
          className="w-24 md:w-32 h-28 md:h-36 rounded-[1.5rem] overflow-hidden rotate-[12deg] shadow-2xl border border-white/10 relative"
        >
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80" alt="Portrait" className="w-full h-full object-cover mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-500" />
          <div className="absolute inset-0 bg-[#6D28D9] mix-blend-multiply opacity-60 hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
        </motion.div>
      </motion.div>

      <motion.div
        custom={4} variants={floatingVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="absolute right-[18%] lg:right-[22%] bottom-[30%] lg:bottom-[35%] hidden sm:block opacity-80 hover:opacity-100 transition-opacity z-20"
      >
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 9, ease: "easeInOut", delay: 1.5 }}
          className="w-28 md:w-36 h-28 md:h-36 rounded-[1.5rem] overflow-hidden rotate-[-10deg] shadow-2xl border border-white/10 relative"
        >
          <img src="https://images.unsplash.com/photo-1573167101669-476636b96cea?auto=format&fit=crop&q=80" alt="Work" className="w-full h-full object-cover mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-500" />
          <div className="absolute inset-0 bg-[#A855F7] mix-blend-multiply opacity-60 hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <footer className="bg-[#000000] pt-24 pb-12 relative overflow-hidden">
      {/* Giant Background Watermark */}
      <div className="absolute inset-x-0 bottom-[-2vw] overflow-hidden select-none pointer-events-none flex justify-center z-0">
        <h1 className="text-[20vw] font-display font-bold text-white/[0.02] leading-none tracking-tighter uppercase whitespace-nowrap">
          Orvix
        </h1>
      </div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12"
      >
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-5 flex flex-col justify-between">
          <div>
            <a href="#" className="group inline-block">
              <div className="text-4xl font-display font-medium tracking-wide text-white mb-6 flex items-center gap-3">
                <div className="grid grid-cols-2 gap-[2px] w-8 h-8 rotate-45 group-hover:rotate-[225deg] transition-transform duration-700 ease-in-out">
                  <div className="w-full h-full bg-[#A855F7] rounded-sm"></div>
                  <div className="w-full h-full bg-[#A855F7]/60 rounded-full"></div>
                  <div className="w-full h-full bg-[#A855F7]/60 rounded-full"></div>
                  <div className="w-full h-full bg-[#A855F7] rounded-sm group-hover:scale-90 transition-transform duration-500"></div>
                </div>
                <span>Orvix</span>
              </div>
            </a>
            <p className="text-white/50 text-base max-w-[320px] leading-relaxed mb-10 font-light">
              We are a human-centered creative digital agency crafting clear, thoughtful, and deeply meaningful digital experiences.
            </p>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-3.5 rounded-full border border-white/10 hover:border-[#A855F7]/50 overflow-hidden transition-all duration-500 w-fit backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#A855F7]/20 to-purple-600/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            <span className="relative flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-white/90 group-hover:text-white transition-colors">
              Let's Talk
              <div className="w-2 h-2 rounded-full bg-[#A855F7] group-hover:shadow-[0_0_15px_rgba(168,85,247,0.8)] transition-all duration-500" />
            </span>
          </motion.button>
        </motion.div>

        <div className="col-span-1 md:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          <motion.div variants={itemVariants}>
            <h4 className="font-medium mb-8 text-white text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-[2px] bg-[#A855F7]"></span> Explore
            </h4>
            <ul className="space-y-5 text-sm text-white/60 font-light">
              {['Work', 'Services', 'Agency', 'Process', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="group inline-flex items-center gap-2 hover:text-white transition-colors">
                    <span className="relative overflow-hidden pb-1">
                      {item}
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#A855F7] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                    </span>
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#A855F7]" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-medium mb-8 text-white text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-[2px] bg-[#A855F7]"></span> Follow
            </h4>
            <ul className="space-y-5 text-sm text-white/60 font-light">
              {['Instagram', 'Twitter', 'LinkedIn', 'Behance'].map((item) => (
                <li key={item}>
                  <a href="#" className="group inline-flex items-center gap-2 hover:text-white transition-colors">
                    <span className="relative overflow-hidden pb-1">
                      {item}
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#A855F7] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="col-span-2 md:col-span-1 lg:col-span-1 mt-4 lg:mt-0">
            <h4 className="font-medium mb-8 text-white text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-[2px] bg-[#A855F7]"></span> Contact
            </h4>
            <ul className="space-y-5 text-sm text-white/60 font-light">
              <li>
                <a href="mailto:hello@orvix.com" className="hover:text-white transition-colors relative overflow-hidden pb-1 group inline-block">
                  hello@orvix.com
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/30 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-white transition-colors relative overflow-hidden pb-1 group inline-block">
                  +1 234 567 890
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/30 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                </a>
              </li>
              <li className="pt-6 text-white/40 leading-relaxed border-t border-white/10 mt-6">
                123 Creative Street<br />
                Design District<br />
                New York, NY 10001
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10"
      >
        <p className="text-white/40 text-sm font-light tracking-wide">
          © {new Date().getFullYear()} Orvix. All rights reserved.
        </p>
        <div className="flex items-center gap-8 text-sm text-white/40 font-light tracking-wide">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </motion.div>
    </footer>
  );
}
