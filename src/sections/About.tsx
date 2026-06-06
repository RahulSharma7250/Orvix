import { motion } from "motion/react";
import { Globe, BookOpen, Users, ArrowRight, Sparkles } from "lucide-react";

export function About() {
  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <section className="py-32 bg-[#000000] relative border-t border-white/5 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24"
        >
          
          {/* Left Column */}
          <div className="flex flex-col">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 self-start">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs text-white/80 font-medium tracking-widest uppercase">Why Choose Us</span>
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl lg:text-8xl font-display leading-[1.05] tracking-tight mb-12 uppercase">
              <span className="font-medium text-white">Meet The Minds</span><br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>Behind The Work</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="mt-8 rounded-[2.5rem] overflow-hidden w-full lg:w-[90%] relative aspect-[3/4] group border border-white/5 hover:border-primary/30 transition-colors duration-700 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#A855F7]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1, ease: "easeOut" }}
                src="https://images.unsplash.com/photo-1614729939124-032f0b5699ce?auto=format&fit=crop&q=80" 
                alt="Creative portrait"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 z-10" />
              <div className="absolute inset-0 bg-[#A855F7] mix-blend-multiply opacity-40 group-hover:opacity-10 transition-opacity duration-700 z-10" />
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col pt-4 lg:pt-12">
            <motion.div variants={itemVariants} className="justify-end gap-4 mb-16 hidden lg:flex">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all cursor-pointer text-white">X</div>
              <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center cursor-pointer hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all"><Globe size={20} /></div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all cursor-pointer text-white">in</div>
            </motion.div>

            <motion.p variants={itemVariants} className="text-white/70 text-2xl lg:text-4xl leading-tight mb-16 font-sans font-light">
              At Orvix® Studio, we bring together designers, <span className="text-white font-medium relative inline-block after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-primary after:bottom-0 after:left-0 hover:text-primary transition-colors cursor-default">strategists</span>, and makers to craft bold, thoughtful digital experiences made with care and curiosity.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-24 border-t border-white/10 pt-10 gap-8">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50">
                   <Globe className="w-6 h-6" />
                 </div>
                 <div>
                    <div className="text-lg font-medium tracking-wide">Over 100 Fields</div>
                    <div className="text-sm text-white/50 uppercase tracking-widest font-mono mt-1">12 Countries Worldwide</div>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="flex -space-x-4">
                    <img className="w-12 h-12 rounded-full border-[3px] border-[#000000] object-cover relative z-20" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="avatar" />
                    <img className="w-12 h-12 rounded-full border-[3px] border-[#000000] object-cover relative z-10" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" alt="avatar" />
                 </div>
                 <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium border border-white/20">+12</div>
              </div>
            </motion.div>
            
            {/* Bottom Cards */}
            <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-6 mt-auto">
              
              <div className="group bg-[#0A0A0A] rounded-[2.5rem] p-8 flex flex-col justify-between border border-white/5 hover:border-primary/40 transition-colors duration-500 h-[360px] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="text-6xl font-display font-medium text-white mb-2 group-hover:text-primary transition-colors duration-500">400+</div>
                  <div className="text-xs text-white/40 mb-10 font-mono uppercase tracking-widest">Trusted Partners</div>
                  <div className="grid grid-cols-3 gap-3 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                    <div className="font-display font-medium text-sm">BookStore</div>
                    <div className="font-display font-bold text-sm">zantic</div>
                    <div className="font-display text-sm">Crona</div>
                    <div className="font-display text-sm mt-2">Mercury</div>
                    <div className="font-display text-sm mt-2">Wager</div>
                  </div>
                </div>
                <button className="relative z-10 w-full bg-gradient-to-r from-[#6D28D9] to-[#A855F7] text-white py-4 rounded-full font-semibold mt-6 shadow-[0_0_20px_rgba(109,40,217,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:scale-[1.02] transition-all duration-300">
                  Book a call
                </button>
              </div>

              <div className="group bg-[#7C3AED] rounded-[2.5rem] p-8 text-white relative overflow-hidden h-[360px] isolate flex flex-col justify-between shadow-[0_0_30px_rgba(124,58,237,0.15)] hover:shadow-[0_0_40px_rgba(124,58,237,0.4)] transition-shadow duration-500">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80" 
                  alt="Team" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply group-hover:opacity-70 transition-opacity duration-700" 
                />
                <div className="relative z-10 flex justify-between items-start border-t border-white/30 pt-4 mb-20">
                   <div className="text-sm font-medium tracking-wide uppercase">Orvix® Fact</div>
                   <div className="text-xs font-bold tracking-widest bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">01/04</div>
                </div>
                
                <div className="relative z-10 mt-auto">
                  <div className="text-7xl font-display font-medium mb-3 leading-none drop-shadow-xl group-hover:-translate-y-1 transition-transform duration-500">230+</div>
                  <p className="text-sm text-white/90 font-medium tracking-wide leading-relaxed">Projects successfully launched worldwide</p>
                </div>
              </div>

            </motion.div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
