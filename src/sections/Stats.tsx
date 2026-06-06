import { motion } from "motion/react";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, Activity, Sparkles, TrendingUp } from "lucide-react";

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);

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
    <section ref={containerRef} className="py-32 bg-[#000000] border-t border-white/5 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-xs text-white/80 font-medium tracking-widest uppercase">Ongoing Impact</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[1.1] uppercase">
              Your Success,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/80 to-white/20">Supported</span>
            </h2>
          </div>
          <p className="text-white/50 text-lg max-w-sm font-sans lg:text-right pb-3">
            Ongoing post-launch support to keep your digital experience stable, updated, and aligned with real user needs.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          
          {/* Card 1 - Image */}
          <motion.div variants={itemVariants} className="group relative bg-[#0A0A0A] rounded-[2.5rem] p-6 lg:p-8 flex flex-col justify-between border border-white/5 h-[480px] hover:border-primary/30 transition-colors duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="w-full h-56 rounded-[1.5rem] overflow-hidden mb-6 relative isolate shadow-2xl">
               <motion.img 
                 whileHover={{ scale: 1.05 }}
                 transition={{ duration: 0.7 }}
                 src="https://images.unsplash.com/photo-1614729939124-032f0b5699ce?auto=format&fit=crop&q=80" 
                 alt="Support" 
                 className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-700" 
               />
               <div className="absolute inset-0 bg-primary/40 mix-blend-multiply opacity-80 group-hover:opacity-20 transition-opacity duration-700" />
               <div className="absolute bottom-4 right-4 w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center -rotate-45 group-hover:rotate-0 group-hover:bg-primary transition-all duration-500 shadow-lg border border-white/20 group-hover:border-primary">
                 <ArrowRight size={20} className="text-white" />
               </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-display font-medium tracking-wide mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all">Priority Support</h3>
              <p className="text-sm text-white/50 leading-relaxed font-sans pr-4 group-hover:text-white/70 transition-colors">Fast response for a seamless and humanistic digital experience that adapts to your needs.</p>
            </div>
          </motion.div>

          {/* Card 2 - Diagram and Button */}
          <motion.div variants={itemVariants} className="group relative bg-[#0A0A0A] rounded-[2.5rem] p-6 lg:p-8 flex flex-col justify-between border border-white/5 h-[480px] hover:border-primary/30 transition-colors duration-500 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             
             <div className="flex-1 flex items-center justify-center relative my-4">
                <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center relative z-10 bg-[#0A0A0A] group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-500">
                   <Activity size={28} className="text-white/50 group-hover:text-primary transition-colors" />
                </div>
                {/* Connecting lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                   <motion.path 
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 1.5, ease: "easeInOut" }}
                     d="M 0 30 Q 30 50 50 50" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" 
                   />
                   <motion.path 
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                     d="M 0 70 Q 30 50 50 50" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" 
                   />
                   <motion.path 
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 1.5, ease: "easeInOut", delay: 0.4 }}
                     d="M 100 30 Q 70 50 50 50" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" 
                   />
                   <motion.path 
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 1.5, ease: "easeInOut", delay: 0.6 }}
                     d="M 100 70 Q 70 50 50 50" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" 
                   />
                </svg>
                <div className="absolute left-8 top-[30%] w-8 h-8 border border-white/10 rounded flex items-center justify-center -translate-y-1/2 bg-[#0A0A0A] group-hover:border-primary/40 transition-colors"><span className="text-[10px] text-white/50 group-hover:text-primary">❖</span></div>
                <div className="absolute left-8 top-[70%] w-8 h-8 shadow-[0_0_0_1px_rgba(255,255,255,0.1)] rounded-full flex items-center justify-center -translate-y-1/2 bg-[#0A0A0A] group-hover:shadow-[0_0_0_1px_rgba(168,85,247,0.4)] transition-shadow"><span className="text-[10px] text-white/50 group-hover:text-primary">⋈</span></div>
                <div className="absolute right-8 top-[30%] w-8 h-8 rounded-full border border-white/10 flex items-center justify-center -translate-y-1/2 bg-[#0A0A0A] group-hover:border-primary/40 transition-colors"><span className="text-[10px] text-white/50 group-hover:text-primary">○</span></div>
                <div className="absolute right-8 top-[70%] w-8 h-8 border border-white/10 rotate-45 flex items-center justify-center -translate-y-1/2 bg-[#0A0A0A] group-hover:border-primary/40 transition-colors"><span className="text-[10px] text-white/50 -rotate-45 group-hover:text-primary">◎</span></div>
             </div>

             <div className="text-center mt-6 relative z-10">
                <h3 className="text-2xl font-display tracking-wide mb-3">Brand Assets, <br/><span className="text-primary font-medium">Made Human</span></h3>
                <p className="text-sm text-white/50 leading-relaxed font-sans mb-8">Maintain a consistent visual identity that evolves with your brand.</p>
                <button className="w-full bg-gradient-to-r from-primary to-purple-500 text-white py-4 rounded-full text-sm font-semibold hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                  Start a Project
                </button>
             </div>
          </motion.div>

          {/* Card 3 - Alert and Chart */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6 h-[480px]">
             
             <motion.div 
               whileHover={{ y: -5 }}
               className="bg-gradient-to-r from-[#A855F7] to-[#6D28D9] rounded-[1.5rem] p-5 flex items-center gap-4 text-white shadow-[0_0_30px_rgba(168,85,247,0.2)] border border-white/10 relative overflow-hidden"
             >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0 relative z-10">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div className="text-sm font-medium leading-relaxed relative z-10">Continuous improvements<br/>after launch.</div>
             </motion.div>

             <div className="flex-1 bg-[#0A0A0A] rounded-[2.5rem] p-6 lg:p-8 border border-white/5 flex flex-col group hover:border-primary/30 transition-colors duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="text-2xl font-display font-medium tracking-wide mb-3 relative z-10">Efficiency</h3>
                <p className="text-sm text-white/50 leading-relaxed font-sans mb-8 relative z-10 group-hover:text-white/70 transition-colors">
                  Cleaner layouts and seamless flows help users interact more effectively.
                </p>

                <ul className="space-y-4 flex-1 relative z-10">
                  <li className="flex items-center gap-4 text-sm text-white/70">
                     <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center"><CheckCircle2 size={12} className="text-primary" /></div> 
                     Adjust text size for mobile
                  </li>
                  <li className="flex items-center gap-4 text-sm text-white/70">
                     <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center"><CheckCircle2 size={12} className="text-primary" /></div> 
                     Tidy up content spacing
                  </li>
                  <li className="flex items-center gap-4 text-sm text-white/70">
                     <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center"><CheckCircle2 size={12} className="text-primary" /></div> 
                     Update or replace visuals
                  </li>
                </ul>

                <div className="flex items-end justify-between mt-8 relative z-10">
                   <div className="text-[10px] text-white/40 pb-2 uppercase tracking-widest font-mono">Measured post-launch</div>
                   <div className="relative w-36 h-[72px] flex justify-center overflow-visible">
                      <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
                         {/* Background track */}
                         <path d="M 5 45 A 40 40 0 0 1 95 45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" strokeLinecap="round" />
                         {/* Animated foreground track */}
                         <motion.path 
                           initial={{ pathLength: 0 }}
                           whileInView={{ pathLength: 0.75 }}
                           transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                           d="M 5 45 A 40 40 0 0 1 95 45" fill="none" stroke="#A855F7" strokeWidth="8" strokeLinecap="round" 
                         />
                      </svg>
                      <div className="absolute -bottom-2 left-0 w-full flex flex-col items-center">
                         <div className="text-2xl font-display font-semibold tracking-tight text-white group-hover:text-primary transition-colors">+38%</div>
                         <div className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Brand Power</div>
                      </div>
                   </div>
                </div>
             </div>

          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
