import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const blur1 = useTransform(scrollYProgress, [0, 0.3], ["10px", "0px"]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const y1 = useTransform(scrollYProgress, [0, 0.3], [50, 0]);

  const blur2 = useTransform(scrollYProgress, [0.3, 0.6], ["10px", "0px"]);
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.6], [50, 0]);

  return (
    <section ref={containerRef} className="relative pt-48 pb-32 bg-[#000000] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col space-y-24">
          <motion.h2 
            className="text-5xl md:text-7xl lg:text-9xl font-display font-medium tracking-tight text-white/40 uppercase"
            style={{ filter: blur1, opacity: opacity1, y: y1 }}
          >
            We don't build <br/> websites.
          </motion.h2>
          
          <motion.h2 
            className="text-5xl md:text-7xl lg:text-9xl font-display font-medium tracking-tight text-white uppercase text-right"
            style={{ filter: blur2, opacity: opacity2, y: y2 }}
          >
            We build <br/> <span className="text-gradient">digital gravity.</span>
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
