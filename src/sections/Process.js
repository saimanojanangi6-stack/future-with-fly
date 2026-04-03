'use client';

import { motion, useInView } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/constants';
import { ArrowRight, Sparkles, Target, Compass } from 'lucide-react';
import { useRef } from 'react';

// Animation variants for the staggered grid
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
};

export default function Process() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section 
      id="process" 
      className="py-20 md:py-32 relative overflow-hidden bg-black selection:bg-accent-cyan/30"
    >
      {/* Immersive Deep Space Background */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-darker/80 via-black to-primary-darker/90" />
        
        <motion.div 
          className="absolute top-0 left-1/4 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-accent-cyan/10 rounded-full blur-[80px] md:blur-[120px] mix-blend-screen"
          animate={{ x: [-30, 30, -30], y: [-30, 30, -30], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-accent-purple/10 rounded-full blur-[80px] md:blur-[120px] mix-blend-screen"
          animate={{ x: [30, -30, 30], y: [30, -30, 30], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 50 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-6 md:mb-8"
            whileHover={{ scale: 1.05, borderColor: 'rgba(0, 229, 255, 0.3)' }}
          >
            <Compass className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent-cyan" />
            <span className="text-xs md:text-sm font-semibold text-white/80 tracking-wide uppercase">
              The Blueprint to Success
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 md:mb-6 text-white tracking-tight leading-tight">
            Your Journey to{' '}
            <span className="relative inline-block mt-2 md:mt-0">
              <span className="bg-gradient-to-r from-accent-cyan via-blue-400 to-accent-purple bg-clip-text text-transparent">
                Study Abroad
              </span>
              <div className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-50" />
            </span>
          </h2>

          <p className="text-base md:text-xl text-white/60 max-w-2xl mx-auto font-light px-4 md:px-0">
            A masterfully crafted, proven pathway designed to transform your international education dreams into a definitive reality.
          </p>
        </motion.div>

        {/* Side-by-Side Steps Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              variants={cardVariants}
              className="relative group h-full"
            >
              {/* Connecting Arrow for Desktop (points to the next card) */}
              {(index + 1) % 3 !== 0 && index !== PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-6 w-12 text-white/20 z-0 group-hover:text-accent-cyan/50 transition-colors">
                  <ArrowRight className="w-full h-8" strokeWidth={1} />
                </div>
              )}

              <div className="relative h-full p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.04] hover:border-accent-cyan/30 hover:shadow-[0_20px_40px_rgba(0,229,255,0.1)] z-10 flex flex-col">
                
                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/0 via-transparent to-accent-purple/0 group-hover:from-accent-cyan/5 group-hover:to-accent-purple/5 transition-all duration-700 opacity-0 group-hover:opacity-100" />
                
                {/* Giant Watermark Number */}
                <div className="absolute -bottom-6 -right-2 text-[120px] font-black text-white/[0.02] select-none pointer-events-none transition-colors duration-500 group-hover:text-accent-cyan/[0.04]">
                  {step.id}
                </div>

                <div className="relative z-10 flex-1">
                  {/* Top Row: Icon & Step Number */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center border border-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:border-accent-cyan/50">
                      <div className="text-white group-hover:text-accent-cyan transition-colors">
                        {step.icon || <Target size={24} />}
                      </div>
                    </div>
                    <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm font-bold tracking-widest group-hover:bg-accent-cyan/10 group-hover:text-accent-cyan transition-colors">
                      STEP 0{step.id}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 transition-all group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent-cyan group-hover:to-blue-400">
                    {step.title}
                  </h3>
                  
                  <p className="text-white/60 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Grand CTA Section */}
        <motion.div
          className="text-center mt-20 md:mt-32 relative z-20"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl mx-auto p-[2px] rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-b from-white/10 to-transparent">
            <div className="p-8 md:p-16 rounded-[2rem] md:rounded-[2.4rem] bg-black/50 backdrop-blur-2xl border border-white/5 relative overflow-hidden group">
              
              {/* Rotating Background Glow */}
              <motion.div 
                className="absolute -inset-20 bg-gradient-to-r from-accent-cyan/20 via-blue-500/20 to-accent-purple/20 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-1000 hidden md:block"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center mb-6 md:mb-8 border border-white/10">
                  <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-accent-cyan" />
                </div>
                
                <h3 className="text-3xl md:text-5xl font-black text-white mb-4 md:mb-6 tracking-tight">
                  Ready to Ignite Your Future?
                </h3>
                <p className="text-base md:text-xl text-white/60 mb-8 md:mb-10 max-w-2xl mx-auto font-light">
                  Join thousands of successful students who have transformed their aspirations into global achievements.
                </p>
                
                <motion.a
                  href="#contact"
                  className="group/btn relative inline-flex items-center justify-center gap-3 px-8 md:px-10 py-4 md:py-5 rounded-full bg-white text-black font-bold text-base md:text-lg overflow-hidden transition-transform w-full sm:w-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Begin Your Application
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan via-blue-400 to-accent-cyan opacity-0 group-hover/btn:opacity-20 transition-opacity" />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}