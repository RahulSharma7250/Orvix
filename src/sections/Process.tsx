import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Rocket, Paintbrush, Search } from "lucide-react";

const STEPS = [
  {
    id: "01",
    title: "Discovery",
    description: "We start by understanding your brand, goals, and users. Through research and conversations, we uncover real needs to build a solid foundation.",
    icon: Search,
    tags: ['Research', 'User Insights', 'Brand Audit', 'Strategy', 'Workshops'],
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80",
    color: "from-blue-500/20 to-purple-500/20",
    iconColor: "text-blue-400"
  },
  {
    id: "02",
    title: "Design & Build",
    description: "We translate insights into clear, meaningful design systems and experiences—focused on usability, emotion, and visual clarity.",
    icon: Paintbrush,
    tags: ['UI/UX Design', 'Brand Identity', 'Design System', 'Motion Design', 'Prototyping'],
    image: "https://images.unsplash.com/photo-1573167101669-476636b96cea?auto=format&fit=crop&q=80",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400"
  },
  {
    id: "03",
    title: "Launch & Optimize",
    description: "After launch, we refine and improve through feedback and real-world usage—ensuring your digital experience continues to grow.",
    icon: Rocket,
    tags: ['Q/A testing', 'Optimization', 'Iteration', 'Analytics', 'Support'],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80",
    color: "from-pink-500/20 to-orange-500/20",
    iconColor: "text-pink-400"
  }
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 bg-[#000000] relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-32 gap-8 border-b border-white/5 pb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display uppercase tracking-tight text-white leading-none">
            Our <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">Approach</span>
          </h2>
          <p className="text-white/50 text-lg max-w-md font-sans lg:text-right">
            We follow a clear, collaborative process designed to keep things transparent, efficient, and focused on real human needs.
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated Vertical Line */}
          <div className="hidden md:flex absolute left-0 top-0 bottom-0 w-20 justify-center pointer-events-none">
            <div className="w-[2px] bg-white/5 rounded-full overflow-hidden h-full">
              <motion.div 
                className="w-full bg-gradient-to-b from-primary via-purple-400 to-pink-500"
                style={{ height: lineHeight }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-24 lg:gap-32">
            {STEPS.map((step, index) => (
              <ProcessStep key={step.id} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index }: { step: any, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      className="relative flex flex-col md:flex-row gap-12 lg:gap-16 xl:gap-24 md:pl-[100px] z-10"
    >
      {/* Number Indicator */}
      <div className="hidden md:flex absolute left-0 top-0 w-20 h-11 items-center justify-center z-10">
        <div className="w-11 h-11 rounded-full bg-black border border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,1)]">
          <span className="text-xs font-mono text-white/80">{step.id}</span>
        </div>
      </div>

      <div className="flex-1 pt-2">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${step.iconColor} shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]`}>
            <step.icon size={20} />
          </div>
          <h3 className="text-3xl md:text-4xl font-display uppercase tracking-wide text-white">{step.title}</h3>
        </div>
        
        <p className="text-white/50 text-lg mb-10 max-w-xl leading-relaxed font-sans">
          {step.description}
        </p>
        
        <div className="flex flex-wrap gap-3">
          {step.tags.map((badge: string, i: number) => (
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.05) }}
              key={badge} 
              className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-xs font-medium text-white/50 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="w-full md:w-[350px] lg:w-[450px] xl:w-[500px] aspect-[4/3] rounded-[2rem] overflow-hidden shrink-0 group relative border border-white/5">
        <div className={`absolute inset-0 bg-gradient-to-tr ${step.color} opacity-30 group-hover:opacity-50 transition-opacity duration-700 z-10`} />
        <img 
          src={step.image} 
          alt={step.title} 
          className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
        />
        
        {/* Glow behind image container */}
        <div className={`absolute inset-0 bg-gradient-to-tr ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none`} />
      </div>
    </motion.div>
  );
}
