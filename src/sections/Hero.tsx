import { motion, useScroll, useMotionValueEvent, useSpring, AnimatePresence } from "motion/react";
import { ArrowRight, Globe, Layers } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [frameIndex, setFrameIndex] = useState(1);
  const [imagesPreloaded, setImagesPreloaded] = useState(false);

  const phases = [
    {
      badge: "01 / DESIGN",
      heading: (
        <div className="flex flex-col gap-3 md:gap-0">
          <span className="font-bold tracking-tighter text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] uppercase leading-[0.85] text-white drop-shadow-lg">Creative</span>
          <span className="font-bold tracking-tighter text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] uppercase leading-[0.85] text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.8)' }}>Design</span>
        </div>
      ),
      description: "Crafting intuitive UI/UX, seamless web experiences, and stunning visual identities that elevate brands and captivate users.",
      buttonText: "Explore Design"
    },
    {
      badge: "02 / ENGINEERING",
      heading: (
        <div className="flex flex-col gap-3 md:gap-0">
          <span className="font-bold tracking-tighter text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] uppercase leading-[0.85] text-white drop-shadow-lg">Digital</span>
          <span className="font-bold tracking-tighter text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] uppercase leading-[0.85] text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.8)' }}>Platforms</span>
        </div>
      ),
      description: "Building high-performance web and mobile applications engineered for speed, security, and limitless scalability.",
      buttonText: "View Tech"
    },
    {
      badge: "03 / GROWTH",
      heading: (
        <div className="flex flex-col gap-3 md:gap-0">
          <span className="font-bold tracking-tighter text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] uppercase leading-[0.85] text-white drop-shadow-lg">AI-Driven</span>
          <span className="font-bold tracking-tighter text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] uppercase leading-[0.85] text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.8)' }}>Growth</span>
        </div>
      ),
      description: "Leveraging AI Ads, social media strategies, and data-driven marketing to maximize reach and exponential ROI.",
      buttonText: "Scale Brand"
    }
  ];

  const currentPhase = Math.min(2, Math.floor((frameIndex - 1) / 8));
  const phaseData = phases[currentPhase];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Highly responsive, snappy spring physics for smooth interpolation without visual lag
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 100,
    mass: 0.4,
  });

  // Scroll-linked frame update for desktop and mobile (completes at 90% scroll to avoid cut-off)
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const totalFrames = 24;
    const completionThreshold = 0.90; // Frame 24 is reached at 90% scroll depth
    const progressRatio = Math.min(1, latest / completionThreshold);
    const frame = Math.min(
      totalFrames,
      Math.max(1, Math.floor(progressRatio * totalFrames) + 1)
    );
    setFrameIndex(frame);
  });

  // Preload frames to browser cache
  useEffect(() => {
    const promises = Array.from({ length: 24 }, (_, i) => {
      return new Promise((resolve) => {
        const img = new Image();
        const paddedIndex = String(i + 1).padStart(3, "0");
        img.src = `/hero/ezgif-frame-${paddedIndex}.jpg`;
        img.onload = resolve;
        img.onerror = resolve;
      });
    });
    Promise.all(promises).then(() => setImagesPreloaded(true));
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#000000] text-white h-[300vh] md:h-[240vh]"
    >
      <div className="sticky top-0 h-[100dvh] md:h-screen w-full flex flex-col justify-start md:justify-center overflow-hidden pt-28 md:pt-24 pb-4">
        {/* Background with warm intense orange/red glowing aesthetic and scroll-driven frames */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none bg-black">
          {Array.from({ length: 24 }).map((_, i) => {
            const frameNum = i + 1;
            const paddedIndex = String(frameNum).padStart(3, "0");
            return (
              <img
                key={frameNum}
                src={`/hero/ezgif-frame-${paddedIndex}.jpg`}
                alt={`Background Frame ${frameNum}`}
                className="absolute inset-0 w-full h-full object-cover object-[center_30%] origin-right filter brightness-[1.15] contrast-[1.05]"
                style={{
                  opacity: frameIndex === frameNum ? 1.0 : 0,
                  pointerEvents: "none",
                }}
              />
            );
          })}

          {/* Gradient overlays to create the dramatic lighting and cinematic fade */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/60 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#000000]/10 via-transparent to-transparent z-10" />
          {/* Extra strong bottom fade for a seamless cinematic transition */}
          <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#000000] via-[#000000]/90 to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-0 bg-[#000000]/10 mix-blend-overlay z-10" />
          <motion.div
            animate={{
              x: [0, 40, -20, 0],
              y: [0, -30, 20, 0],
              scale: [1, 1.05, 0.95, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[20%] right-[10%] w-[800px] h-[800px] bg-primary/25 blur-[120px] rounded-full mix-blend-screen z-10 pointer-events-none"
          />
          <motion.div
            animate={{
              x: [0, -30, 30, 0],
              y: [0, 40, -20, 0],
              scale: [1, 0.95, 1.05, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/20 blur-[120px] rounded-full mix-blend-screen z-10 pointer-events-none"
          />
        </div>

        {/* Vertical Grid Lines from reference */}
        <div className="absolute inset-0 z-0 flex justify-evenly pointer-events-none px-6 lg:px-12 max-w-[1400px] mx-auto w-full">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-[1px] h-full bg-white/[0.04]" />
          ))}
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full flex-1 flex flex-col relative z-10">

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-4 flex-1">
            {/* Left Column */}
            <div className="flex items-stretch lg:col-span-7 min-h-[460px]">
              {/* Vertical Progress Timeline */}
              <div className="hidden sm:flex flex-col items-center justify-between py-6 mr-10 relative w-6 select-none pointer-events-none">
                <div className="absolute top-6 bottom-6 w-[1px] bg-white/[0.08]" />
                
                <motion.div 
                  className="absolute w-[2px] bg-gradient-to-b from-primary to-secondary rounded-full"
                  animate={{
                    top: currentPhase === 0 ? "24px" : currentPhase === 1 ? "48%" : "calc(100% - 70px)",
                    height: "44px"
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />

                {['DSGN', 'BLD', 'SCL'].map((step, idx) => {
                  const isActive = currentPhase === idx;
                  return (
                    <div key={step} className="flex flex-col items-center gap-1.5 relative z-10">
                      <motion.div 
                        className="w-2.5 h-2.5 rounded-full border bg-black"
                        animate={{
                          borderColor: isActive ? "var(--color-glow)" : "rgba(255,255,255,0.15)",
                          scale: isActive ? 1.3 : 1,
                          boxShadow: isActive ? "0 0 12px var(--color-glow)" : "none",
                          backgroundColor: isActive ? "var(--color-primary)" : "rgba(0,0,0,1)"
                        }}
                        transition={{ duration: 0.4 }}
                      />
                      <motion.span 
                        className="text-[8px] font-mono tracking-widest font-bold"
                        animate={{
                          color: isActive ? "#FFFFFF" : "rgba(255,255,255,0.2)"
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        {step}
                      </motion.span>
                    </div>
                  );
                })}
              </div>

              {/* Text content area */}
              <div className="flex-1 flex flex-col justify-start md:justify-center pt-8 md:pt-0 h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPhase}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col justify-start md:justify-center h-full"
                  >
                    <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full mb-8 md:mb-6 w-fit hover:bg-white/[0.08] hover:border-primary/30 transition-all duration-300 cursor-default">
                      <Globe className="w-3.5 h-3.5 text-primary animate-pulse" />
                      <span className="text-[10px] text-white/80 font-medium tracking-wider uppercase">
                        {phaseData.badge}
                      </span>
                    </div>

                    <h1 className="font-display font-medium uppercase mb-10 md:mb-6">
                      {phaseData.heading}
                    </h1>

                    <p className="text-sm md:text-base text-white/50 max-w-sm mb-12 md:mb-8 font-sans tracking-wide leading-relaxed font-light">
                      {phaseData.description}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                      <button className="flex items-center gap-3.5 bg-primary hover:bg-secondary hover:scale-105 active:scale-95 transition-all duration-300 text-white py-2 pl-6 pr-2 rounded-full font-medium shadow-[0_0_30px_rgba(124,58,237,0.25)] text-sm group w-fit">
                        {phaseData.buttonText}
                        <div className="bg-white text-black p-2.5 rounded-full group-hover:translate-x-1 transition-transform duration-300">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column - Floating Elements */}
            <div className="hidden lg:flex flex-col justify-center items-end relative lg:col-span-5 h-[520px] w-full scale-[0.80] translate-y-40 origin-right">
              <AnimatePresence mode="wait">
                {currentPhase === 0 && (
                  <motion.div
                    key="phase-0"
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex justify-end relative select-none"
                  >
                    {/* Dotted backdrop grid */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.06)_1px,_transparent_1px)] bg-[size:16px_16px] opacity-60 rounded-3xl" />

                    {/* UI Design Workspace canvas */}
                    <div className="bg-white/[0.01] border border-white/5 backdrop-blur-2xl rounded-2xl p-6 relative w-[320px] shadow-2xl overflow-hidden hover:border-primary/20 transition-colors duration-500 group">
                      <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/5">
                        <div className="flex items-center gap-2">
                          <Layers className="w-4.5 h-4.5 text-primary" />
                          <span className="text-[11px] font-mono tracking-widest text-white/50">CANVAS_01.FIG</span>
                        </div>
                        <span className="text-[9px] bg-primary/15 border border-primary/30 rounded px-1 text-primary font-mono scale-90">Design Active</span>
                      </div>

                      {/* Mock UI Container */}
                      <div className="flex flex-col gap-3.5 relative z-10">
                        {/* Profile header mock widget */}
                        <div className="flex items-center gap-3 bg-white/[0.02] border border-white/5 rounded-xl p-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary relative flex items-center justify-center font-bold text-xs">O</div>
                          <div className="flex-1">
                            <div className="w-16 h-2 bg-white/20 rounded-full" />
                            <div className="w-10 h-1.5 bg-white/10 rounded-full mt-1.5" />
                          </div>
                        </div>

                        {/* Chart mock widget */}
                        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3.5 flex flex-col gap-2 relative">
                          <div className="w-20 h-2 bg-white/20 rounded-full" />
                          <div className="flex items-end gap-1 h-12 pt-2">
                            {[30, 45, 35, 60, 80].map((h, i) => (
                              <motion.div 
                                key={i} 
                                className="flex-1 bg-primary/25 rounded-sm"
                                animate={{ height: [`${h}%`, `${Math.min(100, h + 15)}%`, `${h}%`] }}
                                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Interactive mock button */}
                        <motion.div 
                          className="bg-primary hover:bg-secondary text-center text-xs font-semibold py-2.5 rounded-xl text-white cursor-pointer relative overflow-hidden flex items-center justify-center gap-1.5"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Submit Project
                          <span className="text-[9px] opacity-65">❖</span>
                          {/* Pulsing ripple outline */}
                          <span className="absolute inset-0 border border-white/30 rounded-xl animate-ping opacity-20 pointer-events-none" />
                        </motion.div>
                      </div>

                      {/* Dynamic Mock Cursor animations to make visual live */}
                      <motion.div 
                        className="absolute z-20 pointer-events-none flex flex-col gap-1 items-start"
                        animate={{
                          x: [50, 180, 120, 50],
                          y: [240, 150, 220, 240]
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)] fill-current">
                          <path d="M4.5 3v15.2l4.4-4.3h6.2L4.5 3z" />
                        </svg>
                        <span className="text-[7px] bg-[#A855F7] border border-purple-300 text-white font-mono px-1 rounded shadow-lg">UX Architect</span>
                      </motion.div>

                      <motion.div 
                        className="absolute z-20 pointer-events-none flex flex-col gap-1 items-start"
                        animate={{
                          x: [240, 80, 200, 240],
                          y: [80, 210, 120, 80]
                        }}
                        transition={{
                          duration: 10,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1.5
                        }}
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 text-pink-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.8)] fill-current">
                          <path d="M4.5 3v15.2l4.4-4.3h6.2L4.5 3z" />
                        </svg>
                        <span className="text-[7px] bg-pink-500 border border-pink-300 text-white font-mono px-1 rounded shadow-lg">Lead UI</span>
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {currentPhase === 1 && (
                  <motion.div
                    key="phase-1"
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex justify-end"
                  >
                    {/* Interactive Code IDE Panel */}
                    <div className="bg-[#050505]/90 border border-white/10 backdrop-blur-2xl rounded-2xl overflow-hidden w-[330px] shadow-[0_20px_50px_rgba(0,0,0,0.6)] font-mono hover:border-secondary/20 transition-all duration-500">
                      {/* Window Header */}
                      <div className="bg-white/[0.03] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                        </div>
                        <span className="text-[10px] text-white/40">AppBuilder.tsx</span>
                        <Globe className="w-3.5 h-3.5 text-white/30" />
                      </div>

                      {/* Code Stream Output */}
                      <div className="p-4 text-[10px] text-white/70 leading-relaxed flex flex-col gap-1.5 select-none">
                        <div className="text-white/30">&gt; npm run build:prod</div>
                        <div className="text-green-400 flex items-center gap-1.5">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          ✓ bundling assets... [done]
                        </div>
                        <div className="text-primary">✓ compiling pages... [done]</div>
                        <div className="text-green-400">✓ optimized core web vitals</div>
                        <div className="text-white/30 mt-1">&gt; latency test: 8ms [99.9% performance]</div>
                        
                        <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-3">
                          <div className="flex flex-col">
                            <span className="text-[8px] text-white/40 uppercase">Webpack Bundle</span>
                            <span className="text-xs font-semibold text-white">Production Build Success</span>
                          </div>
                          <motion.div 
                            className="bg-secondary/10 border border-secondary/30 rounded px-1.5 py-0.5 text-[8px] text-secondary font-semibold flex items-center gap-1"
                            animate={{ opacity: [0.6, 1, 0.6] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            LIVE ON EDGE
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentPhase === 2 && (
                  <motion.div
                    key="phase-2"
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex justify-end"
                  >
                    {/* Pulsing Growth Analytics Chart */}
                    <div className="bg-white/[0.01] border border-white/5 backdrop-blur-2xl rounded-2xl p-5 relative w-[320px] shadow-2xl hover:border-glow/20 transition-all duration-500 overflow-hidden group">
                      
                      {/* Metric Header */}
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-display font-medium text-sm text-white/60 mb-0.5">Campaign Growth</h3>
                          <div className="text-3xl font-display font-bold text-white tracking-tight">+342%</div>
                        </div>
                        <span className="text-[10px] bg-purple-500/10 border border-purple-500/30 text-[#A855F7] px-2 py-0.5 rounded-full font-mono">Conversion Velocity</span>
                      </div>

                      {/* SVG Neon Line Chart Grid backdrop */}
                      <div className="relative h-24 w-full flex items-end justify-center mb-3">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,_transparent_1px)] bg-[size:100%_16px] opacity-80" />
                        
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50">
                          {/* Animated gradient growth line */}
                          <motion.path
                            d="M 0 45 Q 25 35, 50 20 T 100 5"
                            fill="none"
                            stroke="url(#neon-line)"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                          />
                          <defs>
                            <linearGradient id="neon-line" x1="0%" y1="100%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#7C3AED" />
                              <stop offset="100%" stopColor="#A855F7" />
                            </linearGradient>
                          </defs>

                          {/* Glowing target point marker */}
                          <circle cx="100" cy="5" r="4.5" className="fill-[#A855F7] stroke-white stroke-2 drop-shadow-[0_0_8px_var(--color-primary)] animate-pulse" />
                        </svg>
                      </div>

                      {/* Faded bottom description */}
                      <p className="text-[11px] text-white/45 leading-relaxed border-t border-white/5 pt-3">
                        Data-driven AI marketing optimizing ad funnels for maximum reach and ROI.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Partners Footer commented out to keep the design ultra-clean */}
          {/* 
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-col sm:flex-row justify-end items-center gap-6 sm:gap-12 w-full pt-8 relative z-20 pb-4"
        >
          <span className="text-white/40 text-sm tracking-widest hidden sm:block">Our Partners</span>
          <div className="flex flex-wrap justify-center sm:justify-end gap-x-8 gap-y-4 items-center text-white/60">
            <div className="font-display font-medium text-lg flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <span>📚</span> BookStore
            </div>
            <div className="font-display font-bold text-lg flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45 transform" /> zantic
            </div>
            <div className="font-display font-medium text-lg flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <div className="w-4 h-4 bg-transparent border-2 border-white rounded-full" /> Crona
            </div>
            <div className="font-display font-medium text-lg flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <span className="text-sm">⋈</span> Mercury
            </div>
            <div className="font-display font-medium text-lg flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <span>❖</span> Wager
            </div>
          </div>
        </motion.div>
        */}
        </div>
      </div>

      {/* Storytelling Bottom Element */}
      <div className="absolute bottom-0 left-0 w-full flex items-center justify-center h-32 z-20 overflow-hidden pointer-events-none">
        {/* Storytelling Text & Vertical Guide */}
        <div className="absolute bottom-6 flex flex-col items-center gap-3">
           <div className="w-px h-8 bg-gradient-to-b from-transparent to-white/20" />
           <span className="text-[9px] tracking-[0.4em] text-white/30 uppercase font-mono">Chapter 01</span>
           <span className="text-xs text-white/50 tracking-widest uppercase font-light">Scroll to unfold narrative</span>
        </div>
      </div>
    </section>
  );
}

