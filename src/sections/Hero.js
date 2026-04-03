'use client';

import { 
  motion, 
  useScroll, 
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence
} from 'framer-motion';
import { useEffect, useState, useRef, useMemo } from 'react';
import { 
  ArrowRight, 
  Play, 
  Sparkles,
  GraduationCap, 
  Globe2, 
  Award,
  Users,
  TrendingUp,
  Shield,
  Star,
  Rocket,
  CheckCircle2,
  Phone,
  MessageCircle
} from 'lucide-react';
import Button from '@/components/Button';
import Image from 'next/image';

// Static Data
const heroSlides = [
  {
    title: "Dream Universities",
    subtitle: "Await Your Application",
    description: "From Ivy League to Russell Group - Your journey to global excellence starts here",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
    gradient: "from-blue-600 via-cyan-500 to-teal-400"
  },
  {
    title: "98% Success",
    subtitle: "In Visa Approvals",
    description: "Join 10,000+ students who trusted us with their study abroad dreams",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80",
    gradient: "from-purple-600 via-pink-500 to-rose-400"
  },
  {
    title: "500+ Universities",
    subtitle: "Across 25+ Countries",
    description: "Access exclusive partnerships with world's top-ranked institutions",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&q=80",
    gradient: "from-emerald-600 via-green-500 to-lime-400"
  }
];

const liveStats = [
  { 
    icon: Users,
    count: 10247, 
    label: 'Students Placed',
    suffix: '+',
    color: 'from-blue-500 to-cyan-500',
    delay: 0
  },
  { 
    icon: GraduationCap,
    count: 523, 
    label: 'Universities',
    suffix: '+',
    color: 'from-purple-500 to-pink-500',
    delay: 0.2
  },
  { 
    icon: Globe2,
    count: 27, 
    label: 'Countries',
    suffix: '+',
    color: 'from-cyan-500 to-teal-500',
    delay: 0.4
  },
  { 
    icon: TrendingUp,
    count: 98, 
    label: 'Success Rate',
    suffix: '%',
    color: 'from-green-500 to-emerald-500',
    delay: 0.6
  },
];

const destinations = [
  { name: 'USA', flag: '🇺🇸', rank: '#1', color: 'blue', students: '3.2K' },
  { name: 'UK', flag: '🇬🇧', rank: '#2', color: 'purple', students: '2.8K' },
  { name: 'Canada', flag: '🇨🇦', rank: '#3', color: 'red', students: '2.1K' },
];

const features = [
  { icon: Shield, text: 'Free Counseling', active: true },
  { icon: Award, text: 'Scholarship Help', active: true },
  { icon: CheckCircle2, text: 'Visa Support', active: true },
  { icon: Rocket, text: 'Fast Processing', active: true },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredStat, setHoveredStat] = useState(null);
  const heroRef = useRef(null);
  const containerRef = useRef(null);

  // FIXED: All hooks must be called unconditionally at top level
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax transforms - defined at top level
  const offsetX = useTransform(smoothX, [-500, 500], [-30, 30]);
  const offsetY = useTransform(smoothY, [-500, 500], [-30, 30]);
  const rotateY = useTransform(smoothX, [-500, 500], [-10, 10]);
  const rotateX = useTransform(smoothY, [-500, 500], [10, -10]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.width / 2);
        mouseY.set(e.clientY - rect.height / 2);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen bg-black overflow-hidden"
    >
      {/* Animated Mesh Background */}
      <div className="absolute inset-0 -z-20">
        <motion.div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(0, 229, 255, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(123, 97, 255, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 50% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
            `
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Interactive Grid */}
      <motion.div 
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 229, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 229, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          x: offsetX,
          y: offsetY
        }}
      />

      {/* Floating Orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{
              background: `radial-gradient(circle, ${
                i % 3 === 0 ? 'rgba(0, 229, 255, 0.4)' : 
                i % 3 === 1 ? 'rgba(123, 97, 255, 0.4)' : 
                'rgba(59, 130, 246, 0.4)'
              }, transparent)`,
              left: `${(i * 15) % 100}%`,
              top: `${(i * 23) % 100}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="pt-20 pb-6"
        >
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-4">
            {/* Live Indicator */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <motion.div
                  className="w-3 h-3 bg-green-500 rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.8, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full"
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <span className="text-sm font-medium text-green-400">
                127 Students Exploring Now
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3">
              <motion.a
                href="tel:+1234567890"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-4 h-4 text-accent-cyan" />
                <span className="hidden sm:inline text-white">Call Now</span>
              </motion.a>

              <motion.a
                href="https://wa.me/1234567890"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 backdrop-blur-xl border border-green-500/20 hover:bg-green-500/20 transition-all text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                <span className="hidden sm:inline text-green-400">WhatsApp</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Hero Content */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-200px)] py-8 lg:py-12">
          
          {/* Left Content - Centered on Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left"
          >
            {/* Badge - Centered on Mobile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 px-4 md:px-5 py-2 md:py-3 rounded-2xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border border-white/10 backdrop-blur-xl relative overflow-hidden group mx-auto lg:mx-0"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 md:w-5 h-4 md:h-5 text-accent-cyan" />
              </motion.div>
              
              <div className="flex items-center gap-2 relative z-10">
                <Star className="w-3 md:w-4 h-3 md:h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-xs md:text-sm font-bold text-white">Ranked #1 Consultant</span>
              </div>
            </motion.div>

            {/* Dynamic Headline - Centered on Mobile */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.6 }}
                className="space-y-3 md:space-y-4"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight">
                  <span className="block text-white mb-2">
                    {heroSlides[activeSlide].title}
                  </span>
                  <span className={`block bg-gradient-to-r ${heroSlides[activeSlide].gradient} bg-clip-text text-transparent`}>
                    {heroSlides[activeSlide].subtitle}
                  </span>
                </h1>

                <p className="text-base md:text-lg lg:text-xl text-gray-400 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                  {heroSlides[activeSlide].description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Features - Centered Grid on Mobile */}
            <div className="grid grid-cols-2 gap-3 max-w-2xl mx-auto lg:mx-0">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="relative group cursor-pointer"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="p-3 md:p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-accent-cyan/50 transition-all">
                      <IconComponent className="w-5 md:w-6 h-5 md:h-6 text-accent-cyan mb-2 mx-auto lg:mx-0" />
                      <div className="text-xs font-semibold text-white">{feature.text}</div>
                      
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 rounded-2xl opacity-0 group-hover:opacity-100 -z-10 blur-xl"
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Buttons - Centered on Mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-4 md:py-5 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 text-white font-bold text-base md:text-lg overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%', skewX: -20 }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                
                <Rocket className="w-5 md:w-6 h-5 md:h-6 relative z-10" />
                <span className="relative z-10 text-sm md:text-base">Start Free Counseling</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 md:w-6 h-5 md:h-6 relative z-10" />
                </motion.div>
              </motion.a>

              <motion.a
                href="#destinations"
                className="group inline-flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-4 md:py-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 text-white font-bold text-base md:text-lg transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Globe2 className="w-5 md:w-6 h-5 md:h-6" />
                <span className="text-sm md:text-base">Explore Countries</span>
              </motion.a>
            </motion.div>

            {/* Slide Progress - Centered */}
            <div className="flex gap-3 pt-4 max-w-md mx-auto lg:mx-0">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className="relative h-2 flex-1 bg-white/10 rounded-full overflow-hidden"
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${heroSlides[index].gradient}`}
                    initial={{ width: '0%' }}
                    animate={{ 
                      width: activeSlide === index ? '100%' : '0%'
                    }}
                    transition={{ duration: 5, ease: "linear" }}
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right Visual - Hidden on Small Mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative hidden md:block"
          >
            {/* Main Image with 3D Tilt - FIXED */}
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{
                transformStyle: "preserve-3d",
                rotateY,
                rotateX,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="aspect-[3/4] relative"
                >
                  <Image
                    src={heroSlides[activeSlide].image}
                    alt="Students"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  
                  <div className={`absolute inset-0 bg-gradient-to-br ${heroSlides[activeSlide].gradient} mix-blend-overlay opacity-40`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Floating Play Button */}
              <motion.button
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 md:w-20 h-16 md:h-20 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center group"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(255, 255, 255, 0.7)',
                    '0 0 0 20px rgba(255, 255, 255, 0)',
                    '0 0 0 0 rgba(255, 255, 255, 0)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Play className="w-6 md:w-8 h-6 md:h-8 text-blue-600 ml-1 group-hover:scale-110 transition-transform" fill="currentColor" />
              </motion.button>
            </motion.div>

            {/* Floating Country Cards - Desktop Only */}
            <div className="hidden xl:block">
              {destinations.map((dest, index) => (
                <motion.div
                  key={dest.name}
                  initial={{ opacity: 0, scale: 0, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 1.2 + index * 0.15, type: "spring", bounce: 0.5 }}
                  className="absolute bg-black/80 backdrop-blur-2xl rounded-2xl p-4 border border-white/10 shadow-2xl"
                  style={{
                    top: index === 0 ? '10%' : index === 1 ? '45%' : '80%',
                    [index % 2 === 0 ? 'left' : 'right']: '-80px',
                  }}
                  whileHover={{ 
                    scale: 1.1, 
                    x: index % 2 === 0 ? 20 : -20,
                    boxShadow: '0 0 40px rgba(0, 229, 255, 0.3)'
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl md:text-4xl">{dest.flag}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-bold text-white">{dest.name}</span>
                        <span className="text-xs px-2 py-0.5 bg-accent-cyan/20 text-accent-cyan rounded-full font-bold">
                          {dest.rank}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">
                        {dest.students} students
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Live Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="pb-8 md:pb-12"
        >
          <div className="relative rounded-2xl md:rounded-3xl bg-gradient-to-r from-white/5 via-white/10 to-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-8 overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: '200% 200%' }}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
              {liveStats.map((stat, index) => {
                const IconComponent = stat.icon;
                const isHovered = hoveredStat === index;
                
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 + stat.delay, duration: 0.5 }}
                    className="relative group cursor-pointer"
                    onHoverStart={() => setHoveredStat(index)}
                    onHoverEnd={() => setHoveredStat(null)}
                    whileHover={{ scale: 1.05, y: -10 }}
                  >
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 rounded-2xl blur-2xl -z-10`}
                      animate={{ opacity: isHovered ? 0.4 : 0 }}
                      transition={{ duration: 0.3 }}
                    />

                    <div className="text-center">
                      <motion.div
                        className={`inline-flex items-center justify-center w-12 md:w-14 h-12 md:h-14 rounded-2xl bg-gradient-to-br ${stat.color} mb-3 md:mb-4`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <IconComponent className="w-6 md:w-7 h-6 md:h-7 text-white" />
                      </motion.div>

                      <motion.div
                        className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2"
                        animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
                      >
                        <AnimatedCounter target={stat.count} suffix={stat.suffix} />
                      </motion.div>

                      <div className="text-xs md:text-sm font-medium text-gray-400">
                        {stat.label}
                      </div>

                      <motion.div
                        className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ delay: 1.7 + stat.delay, duration: 1 }}
                      >
                        <motion.div
                          className={`h-full bg-gradient-to-r ${stat.color}`}
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ delay: 1.8 + stat.delay, duration: 1.5, ease: "easeOut" }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs text-gray-400 font-medium">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-3 bg-gradient-to-b from-accent-cyan to-accent-purple rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Animated Counter Component
function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}