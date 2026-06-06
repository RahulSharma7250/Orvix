import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MoveUpRight, Sparkles } from "lucide-react";

const PROJECTS = [
  { id: 1, title: "AURA SaaS", category: "SaaS Platform", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop", aspect: "aspect-[4/5]", year: "2024" },
  { id: 2, title: "Lumina AI", category: "AI Interface", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-square", year: "2023" },
  { id: 3, title: "Nexus Store", category: "E-Commerce", image: "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-[4/3]", year: "2024" },
  { id: 4, title: "Vortex App", category: "Mobile App", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-[3/4]", year: "2025" },
];

export function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section ref={containerRef} className="py-32 bg-[#000000] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-white/10 pb-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs text-white/80 font-medium tracking-widest uppercase">Featured Work</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight text-white leading-none">
              Selected <br /> <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>Works</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <button className="hidden md:flex items-center gap-3 text-sm uppercase tracking-widest bg-white text-black px-8 py-4 rounded-full hover:bg-primary hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] font-medium">
              View All Projects <MoveUpRight size={18} />
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-12 md:gap-y-32 items-start">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className={`w-full ${idx % 2 !== 0 ? 'md:mt-48' : ''}`}>
              <ProjectCard project={project} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
      className="group cursor-pointer block"
    >
      <div ref={cardRef} className={`relative w-full overflow-hidden rounded-[2rem] bg-[#0A0A0A] border border-white/5 group-hover:border-primary/40 transition-colors duration-700 ${project.aspect}`}>
        <motion.div 
          className="absolute inset-0 w-full h-full transform-gpu"
          style={{ y }}
        >
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-[130%] object-cover object-center group-hover:scale-[1.03] transition-transform duration-1000 ease-out opacity-70 group-hover:opacity-100"
          />
        </motion.div>
        
        {/* Dynamic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700" />
        
        {/* Hover Reveal Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-90">
          <div className="w-24 h-24 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-[0_0_30px_rgba(0,0,0,0.5)]">
             <span className="text-xs tracking-widest uppercase font-medium">View</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-between items-start px-2">
        <div>
          <h3 className="text-3xl font-display font-medium tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all duration-500">
            {project.title}
          </h3>
          <div className="flex items-center gap-4 mt-4">
             <span className="text-primary text-[10px] uppercase tracking-widest font-semibold border border-primary/30 rounded-full px-3 py-1 bg-primary/10">
               {project.category}
             </span>
             <span className="text-white/40 text-[10px] tracking-widest font-mono uppercase">{project.year}</span>
          </div>
        </div>
        <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-500 text-white/50 group-hover:text-white shadow-lg">
          <MoveUpRight size={24} />
        </div>
      </div>
    </motion.div>
  );
}
