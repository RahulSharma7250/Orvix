import { motion, AnimatePresence } from "motion/react";
import { Quote, MessageSquareQuote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Alex Chen",
    role: "Product Manager",
    quote: "The process felt clear and collaborative from start to finish.",
    text: "Orvix helped us refine our digital experience with thoughtful design decisions that truly considered our users. The end result completely exceeded our expectations and transformed how our audience interacts with us.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Creative Director",
    quote: "A truly cinematic approach to digital storytelling.",
    text: "Working with Orvix Studio was a breath of fresh air. They didn't just build a website; they crafted an immersive journey that perfectly encapsulated our brand's luxury aesthetic. Highly recommended.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    name: "David Ross",
    role: "Founder & CEO",
    quote: "They delivered beyond what we thought was possible.",
    text: "From the initial discovery phase to the final polish, the attention to detail was immaculate. Our conversion rates have skyrocketed since launching the new platform.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    name: "Maya Patel",
    role: "Marketing Lead",
    quote: "Elegant, performant, and incredibly user-friendly.",
    text: "The team at Orvix seamlessly blended high-end aesthetics with flawless performance. We now have a digital presence that truly reflects the quality of our services.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80"
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section className="py-32 bg-[#000000] relative overflow-hidden border-t border-white/5">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-24 max-w-2xl mx-auto"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8">
            <MessageSquareQuote className="w-4 h-4 text-primary" />
            <span className="text-xs text-white/80 font-medium tracking-widest uppercase">Client Stories</span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-display font-medium tracking-tight mb-8 leading-[1.1] uppercase">
            What Our<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>Clients Say</span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-white/60 text-lg font-sans font-light leading-relaxed">
            We work closely with our clients to create clear, thoughtful, and human-centered digital experiences that drive real results.
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Faded side items (mocked with gradients for slider feel) */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#000000] to-transparent z-10 hidden md:block pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#000000] to-transparent z-10 hidden md:block pointer-events-none" />

          {/* Testimonial Card */}
          <div className="max-w-5xl mx-auto bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] group hover:border-primary/30 transition-colors duration-500 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="p-8 md:p-12 relative z-10">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="flex flex-col md:flex-row gap-10 lg:gap-20 items-center"
                >
                  <div className="w-full md:w-[380px] aspect-square rounded-[2rem] overflow-hidden shrink-0 shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/10 relative isolate">
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name} 
                      className="w-full h-full object-cover opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-primary/30 mix-blend-multiply opacity-50 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none" />
                  </div>

                  <div className="flex-1 relative z-10">
                    <Quote className="w-16 h-16 text-primary/40 mb-6 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]" />
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium mb-8 leading-[1.2] text-white">
                      "{testimonials[currentIndex].quote}"
                    </h3>
                    <p className="text-lg text-white/50 leading-relaxed font-sans mb-10 max-w-xl group-hover:text-white/70 transition-colors min-h-[110px]">
                      {testimonials[currentIndex].text}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-[2px] bg-primary/50" />
                      <div>
                        <div className="font-display tracking-wider text-white text-lg">{testimonials[currentIndex].name}</div>
                        <div className="text-primary text-sm uppercase tracking-widest font-mono mt-1">{testimonials[currentIndex].role}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-center flex-row gap-4 mt-16 w-full items-center">
            {testimonials.map((_, index) => (
              <button 
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex 
                    ? "w-10 h-2 bg-gradient-to-r from-primary to-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]" 
                    : "w-2 h-2 bg-white/20 hover:bg-white hover:scale-150"
                }`} 
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
