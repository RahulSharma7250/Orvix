import { motion } from "motion/react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section className="py-32 bg-[#000000] relative overflow-hidden" id="contact">
      {/* Background glowing effects */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.08)_0%,transparent_70%)] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.05)_0%,transparent_70%)] rounded-full pointer-events-none mix-blend-screen" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Typography & Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full mb-8 w-fit">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] text-white/80 font-medium tracking-wider uppercase">
                Available for new projects
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-display uppercase tracking-tighter text-white leading-[0.9] mb-8">
              Let's craft <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/30">
                something
              </span><br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>
                epic.
              </span>
            </h2>

            <p className="text-white/50 text-lg max-w-md font-sans font-light leading-relaxed mb-16">
              Whether you're looking to rebrand, build a new digital platform, or scale your reach—we're ready to bring your vision to life.
            </p>

            <div className="flex flex-col gap-6 text-white/60 font-sans">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email us</div>
                  <a href="mailto:hello@orvix.agency" className="text-white hover:text-primary transition-colors font-medium">hello@orvix.agency</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-pink-500/20 group-hover:border-pink-500/50 group-hover:text-pink-400 transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Visit us</div>
                  <div className="text-white font-medium">100 Cinematic Way, NY 10012</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: The Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-8 md:p-12 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.8)] relative group overflow-hidden"
          >
            {/* Form Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <form className="relative z-10 flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group/input">
                  <input 
                    type="text" 
                    id="name"
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-3 pt-4 text-white font-sans focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                    placeholder="John Doe"
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute left-0 top-4 text-white/40 text-sm font-sans transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-3 peer-valid:text-[10px] uppercase tracking-widest pointer-events-none"
                  >
                    Your Name
                  </label>
                </div>

                <div className="relative group/input">
                  <input 
                    type="email" 
                    id="email"
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-3 pt-4 text-white font-sans focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                    placeholder="john@example.com"
                  />
                  <label 
                    htmlFor="email" 
                    className="absolute left-0 top-4 text-white/40 text-sm font-sans transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-3 peer-valid:text-[10px] uppercase tracking-widest pointer-events-none"
                  >
                    Email Address
                  </label>
                </div>
              </div>

              <div className="relative group/input">
                <input 
                  type="text" 
                  id="company"
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-3 pt-4 text-white font-sans focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                  placeholder="Acme Corp"
                />
                <label 
                  htmlFor="company" 
                  className="absolute left-0 top-4 text-white/40 text-sm font-sans transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-3 peer-valid:text-[10px] uppercase tracking-widest pointer-events-none"
                >
                  Company / Organization
                </label>
              </div>

              <div className="relative group/input pt-2">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-4 font-sans">Project Budget</div>
                <div className="flex flex-wrap gap-3">
                  {['<$10k', '$10k-$50k', '$50k-$100k', '$100k+'].map((budget, i) => (
                    <label key={budget} className="cursor-pointer">
                      <input type="radio" name="budget" value={budget} className="peer sr-only" defaultChecked={i === 1} />
                      <div className="px-5 py-2.5 rounded-full border border-white/10 text-white/50 text-xs font-medium peer-checked:bg-primary/20 peer-checked:border-primary/50 peer-checked:text-primary hover:border-white/30 transition-all">
                        {budget}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="relative group/input pt-2">
                <textarea 
                  id="details"
                  required
                  rows={4}
                  className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-4 text-white font-sans focus:outline-none focus:border-primary/50 focus:bg-white/[0.04] transition-colors peer placeholder-transparent resize-none"
                  placeholder="Tell us about your project..."
                />
                <label 
                  htmlFor="details" 
                  className="absolute left-4 top-4 text-white/40 text-sm font-sans transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-3 peer-valid:text-[10px] uppercase tracking-widest pointer-events-none bg-black px-1"
                >
                  Project Details
                </label>
              </div>

              <button 
                type="submit"
                className="w-full mt-2 bg-white text-black py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-transparent hover:text-white border border-transparent hover:border-white/20 transition-all duration-300 group/btn relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <span className="relative z-10 uppercase tracking-widest text-sm">Send Enquiry</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
