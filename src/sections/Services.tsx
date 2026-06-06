import { motion } from "motion/react";
import { useRef } from "react";
import { Layers, MessageSquare, Sparkles, Code2, Cpu } from "lucide-react";

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } 
    }
  };

  return (
    <section ref={containerRef} className="pt-24 pb-32 bg-[#000000] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none opacity-50" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 cursor-default hover:bg-white/[0.08] transition-colors">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs text-white/80 font-medium tracking-widest uppercase">Our Capabilities</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-display tracking-tight mb-6 font-medium uppercase text-white drop-shadow-lg">
            Design With Purpose.<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>Build With Impact.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl font-sans font-light leading-relaxed">
            We engineer digital ecosystems that blend breathtaking aesthetics with ruthless performance. 
            Transforming brands through design, technology, and strategic growth.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[220px]"
        >
          {/* Web Dev */}
          <motion.div variants={itemVariants} className="md:col-span-5 md:row-span-2 bg-[#050505] rounded-3xl p-8 border border-white/5 flex flex-col group hover:border-primary/30 transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="w-full h-48 rounded-2xl overflow-hidden mb-8 relative z-10">
               <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80" alt="Office" className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:scale-105 group-hover:mix-blend-normal transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
            </div>
            <div className="mt-auto relative z-10">
              <Code2 className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-2xl font-display font-medium mb-3 tracking-wide text-white">Website Engineering</h3>
              <p className="text-sm text-white/50 leading-relaxed font-sans font-light">Custom, high-performance web applications built for scale, speed, and stunning digital presence. We use modern stacks to deliver flawless experiences.</p>
            </div>
          </motion.div>

          <div className="md:col-span-4 md:row-span-2 flex flex-col gap-5">
             {/* UI/UX Design */}
             <motion.div variants={itemVariants} className="flex-1 bg-[#050505] rounded-3xl p-8 border border-white/5 flex flex-col justify-between group hover:border-white/20 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-500 pointer-events-none">
                  <Layers className="w-24 h-24 text-white" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-4 relative z-10">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-display font-medium mb-2 tracking-wide text-white">UI/UX Design</h3>
                  <p className="text-sm text-white/50 leading-relaxed font-light">Intuitive, human-centered interfaces that captivate users and ensure seamless journeys.</p>
                </div>
             </motion.div>

             {/* Graphic Design */}
             <motion.div variants={itemVariants} className="flex-1 bg-[#050505] rounded-3xl p-8 border border-white/5 flex flex-col justify-between group hover:border-white/20 transition-all duration-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex -space-x-4">
                     <img className="w-12 h-12 rounded-full border-[3px] border-[#050505] object-cover" src="https://images.unsplash.com/photo-1626785773579-c13f6cb2f20a?q=80&w=100&auto=format&fit=crop" alt="avatar" />
                     <img className="w-12 h-12 rounded-full border-[3px] border-[#050505] object-cover" src="https://images.unsplash.com/photo-1561089489-f13d5e730d72?q=80&w=100&auto=format&fit=crop" alt="avatar" />
                     <div className="w-12 h-12 rounded-full border-[3px] border-[#050505] bg-primary flex items-center justify-center text-xs font-bold text-white">+5</div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-display font-medium tracking-wide text-white mb-2">Graphic Design</h3>
                  <p className="text-sm text-white/50 leading-relaxed mt-1 font-light">Bold visual storytelling covering branding, identity, and creative assets.</p>
                </div>
             </motion.div>
          </div>

          <div className="md:col-span-3 md:row-span-2 flex flex-col gap-5">
             {/* App Development */}
             <motion.div variants={itemVariants} className="flex-1 bg-[#050505] rounded-3xl p-8 border border-white/5 flex flex-col py-10 group hover:border-purple-500/30 transition-all duration-500 overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="flex-1 flex justify-center items-center mb-8 relative z-10 pointer-events-none">
                   <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center relative group-hover:rotate-90 transition-transform duration-1000 ease-in-out">
                      <div className="absolute w-14 h-[1px] bg-white/20 left-full top-1/2 -ml-2" />
                      <div className="absolute w-[1px] h-14 bg-white/20 bottom-full left-1/2 -mb-2" />
                      <div className="absolute w-[1px] h-14 bg-white/20 top-full left-1/2 -mt-2" />
                      <div className="w-10 h-10 bg-primary flex overflow-hidden rounded-sm shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                        <div className="w-1/2 h-full bg-primary" />
                        <div className="w-1/2 h-full bg-[#6D28D9]" />
                      </div>
                   </div>
                </div>
                <div className="relative z-10 text-center">
                  <h3 className="text-xl font-display font-medium mb-2 tracking-wide text-white">App Development</h3>
                  <p className="text-xs text-white/50 leading-relaxed">Robust mobile applications connecting your brand with users across all device ecosystems.</p>
                </div>
             </motion.div>
          </div>

          {/* Social Media */}
          <motion.div variants={itemVariants} className="md:col-span-3 md:row-span-2 bg-[#050505] rounded-3xl p-8 border border-white/5 flex flex-col items-center justify-center text-center group hover:border-white/20 transition-all duration-500">
             <div className="w-32 h-32 rounded-full border border-white/10 flex items-center justify-center mb-8 relative">
                <motion.div 
                  className="absolute inset-0 rounded-full border border-primary/30"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="absolute inset-0 rounded-full border border-[0.5px] border-white/5 scale-[1.3]" />
                <Cpu className="w-8 h-8 text-white/80 group-hover:text-primary transition-colors duration-500" />
             </div>
             <h3 className="text-xl font-display font-medium mb-3 tracking-wide text-white">Social Media</h3>
             <p className="text-sm text-white/50 leading-relaxed font-sans font-light">Growing and nurturing digital communities through strategic engagement.</p>
          </motion.div>

          {/* Content Creation */}
          <motion.div variants={itemVariants} className="md:col-span-5 md:row-span-2 bg-[#050505] rounded-3xl p-8 border border-white/5 flex flex-col justify-center relative overflow-hidden group hover:border-primary/20 transition-all duration-500">
             <div className="absolute inset-x-0 bottom-0 h-[150%] bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none" />
             <div className="relative z-10 flex flex-col h-full justify-center items-center text-center">
               <MessageSquare className="w-10 h-10 text-white/60 mb-6 group-hover:scale-110 group-hover:text-white transition-all duration-500" />
               <h3 className="text-3xl font-display font-medium mb-4 tracking-wide text-white">Content Creation</h3>
               <p className="text-sm text-white/50 leading-relaxed font-light max-w-md">Compelling narratives, powerful copywriting, and visual content that captivate, convert, and drive immense brand growth.</p>
             </div>
          </motion.div>

          {/* AI Ads */}
          <motion.div variants={itemVariants} className="md:col-span-4 md:row-span-2 bg-[#050505] rounded-3xl p-8 border border-white/5 flex flex-col justify-between group hover:border-white/20 transition-all duration-500">
             <div className="flex-1 flex items-end gap-3 lg:gap-4 mb-10 px-2 justify-center">
                {[30, 45, 60, 40, 80, 100].map((h, i) => (
                  <motion.div 
                    key={i} 
                    className="w-8 bg-gradient-to-t from-primary/20 to-primary rounded-sm relative"
                    initial={{ height: "0%" }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                  />
                ))}
             </div>
             <div className="flex justify-between items-end border-t border-white/5 pt-6">
               <div>
                 <h3 className="text-xl font-display font-medium mb-1 tracking-wide text-white">AI Advertising</h3>
                 <p className="text-xs text-white/40 leading-relaxed">Data-driven AI targeting.</p>
               </div>
               <div className="text-right">
                 <div className="text-sm font-bold mb-0.5 text-primary">+250%</div>
                 <div className="text-[10px] uppercase tracking-widest text-white/30">Conversion</div>
               </div>
             </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
