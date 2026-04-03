'use client';

import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { CheckCircle, Users, Award, Globe, TrendingUp, Shield, Sparkles, ArrowRight, Star, Zap } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';

export default function About() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const y = useTransform(smoothProgress, [0, 1], [100, -100]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [15, 0, -15]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      icon: <Users className="w-7 h-7" />,
      title: 'Expert Counselors',
      description: 'Certified advisors with 10+ years of global education expertise and proven success',
      stat: '50+',
      statLabel: 'Expert Team',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      color: 'blue',
      particles: 8
    },
    {
      icon: <Award className="w-7 h-7" />,
      title: 'Proven Excellence',
      description: '98% visa success rate with industry-leading placement records worldwide',
      stat: '98%',
      statLabel: 'Success Rate',
      gradient: 'from-purple-500 via-pink-500 to-rose-500',
      color: 'purple',
      particles: 10
    },
    {
      icon: <Globe className="w-7 h-7" />,
      title: 'Global Network',
      description: 'Strategic partnerships with 500+ top-tier universities across all continents',
      stat: '500+',
      statLabel: 'Universities',
      gradient: 'from-cyan-500 via-teal-500 to-emerald-500',
      color: 'cyan',
      particles: 12
    }
  ];

  const highlights = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      text: 'AI-powered university matching algorithm with 95% accuracy',
      color: 'cyan',
      badge: 'NEW'
    },
    {
      icon: <Shield className="w-5 h-5" />,
      text: 'End-to-end support with dedicated counselor throughout your journey',
      color: 'purple'
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      text: 'Exclusive scholarship opportunities worth $10M+ annually',
      color: 'cyan',
      badge: 'HOT'
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      text: 'Free comprehensive profile evaluation and personalized roadmap',
      color: 'purple'
    },
    {
      icon: <Star className="w-5 h-5" />,
      text: 'Premium mock interview sessions with university admission experts',
      color: 'cyan'
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: '24/7 post-arrival support with local student community network',
      color: 'purple'
    }
  ];

  const stats = [
    { value: '15+', label: 'Years Experience', delay: 0, icon: '🎓', color: 'from-blue-500 to-cyan-500' },
    { value: '10K+', label: 'Students Placed', delay: 0.1, icon: '👨‍🎓', color: 'from-purple-500 to-pink-500' },
    { value: '25+', label: 'Countries', delay: 0.2, icon: '🌍', color: 'from-cyan-500 to-teal-500' },
    { value: '500+', label: 'Universities', delay: 0.3, icon: '🏛️', color: 'from-amber-500 to-orange-500' }
  ];

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Ultra Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-primary-darker to-primary-dark" />
      
      {/* Animated Gradient Orbs */}
      <motion.div 
        className="absolute top-0 left-0 w-[800px] h-[800px] bg-accent-purple/20 rounded-full blur-[150px]"
        style={{ y, opacity, scale }}
        animate={{
          x: [0, 100, 0],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-accent-cyan/20 rounded-full blur-[150px]"
        style={{ 
          y: useTransform(y, (value) => -value), 
          opacity,
          scale 
        }}
        animate={{
          x: [0, -100, 0],
          rotate: [360, 180, 0]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Animated Grid with Pulse */}
      <motion.div 
        className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"
        animate={{
          backgroundPosition: ['0px 0px', '50px 50px']
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{ 
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)'
        }}
      />

      {/* Floating Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-accent-cyan rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut"
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        {/* Mega Header with Animations */}
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Animated Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 mb-8 glass rounded-full border border-accent-cyan/30 relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(0, 229, 255, 0.2)',
                '0 0 40px rgba(123, 97, 255, 0.3)',
                '0 0 20px rgba(0, 229, 255, 0.2)'
              ]
            }}
            transition={{
              boxShadow: { duration: 3, repeat: Infinity }
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent-cyan/10 to-accent-purple/10"
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5 text-accent-cyan" />
            </motion.div>
            <span className="text-sm font-semibold text-white/90 relative z-10">
              Trusted by 10,000+ Students Worldwide
            </span>
          </motion.div>

          {/* Massive Title with Gradient Animation */}
          <motion.h2 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 md:mb-8 leading-tight px-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.span
              className="block mb-2"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Transforming Dreams Into
            </motion.span>
            <motion.span 
              className="inline-block bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-cyan bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 200%' }}
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Global Success
            </motion.span>
          </motion.h2>

          {/* Animated Subtitle */}
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Your trusted partner in navigating the path to{' '}
            <motion.span
              className="text-accent-cyan font-semibold"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              world-class international education
            </motion.span>
          </motion.p>

          {/* Quick Stats Bar */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 md:gap-8 mt-10 md:mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 px-4 md:px-6 py-3 md:py-4 glass rounded-2xl border border-white/10 hover:border-accent-cyan/50 transition-all group"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <motion.div
                  className="text-2xl md:text-3xl"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                >
                  {stat.icon}
                </motion.div>
                <div>
                  <motion.div 
                    className={`text-xl md:text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs md:text-sm text-white/60">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Main Content Grid - Ultra Responsive */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-24">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Title with Underline Animation */}
            <motion.h3 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-10 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Empowering Students to{' '}
              <span className="relative inline-block">
                <motion.span 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ backgroundSize: '200% 200%' }}
                >
                  Reach Global Heights
                </motion.span>
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 1 }}
                />
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-accent-cyan rounded-full blur-sm"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 1 }}
                  animate={{
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    opacity: { duration: 2, repeat: Infinity }
                  }}
                />
              </span>
            </motion.h3>

            {/* Description with Typewriter Effect Simulation */}
            <div className="space-y-4 md:space-y-6 mb-8 md:mb-12">
              <motion.p 
                className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <motion.span
                  className="font-bold text-accent-cyan"
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Future with Fly
                </motion.span>
                {' '}stands as a beacon of excellence in overseas education consultancy. 
                For over <span className="text-accent-purple font-semibold">15 years</span>, we've been transforming aspirations into achievements, 
                guiding <span className="text-accent-cyan font-semibold">10,000+</span> students toward prestigious institutions across the globe.
              </motion.p>
              <motion.p 
                className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Our elite team of <span className="text-accent-purple font-semibold">50+ certified counselors</span> brings unparalleled expertise, 
                combining cutting-edge AI technology with personalized attention to craft your perfect educational pathway.
              </motion.p>
            </div>

            {/* Enhanced Highlights with Stagger */}
            <div className="space-y-3 md:space-y-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="group flex items-start gap-3 md:gap-4 p-3 md:p-5 rounded-2xl hover:bg-white/5 transition-all duration-500 cursor-pointer relative overflow-hidden"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  {/* Animated Background */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${
                      item.color === 'cyan' 
                        ? 'from-accent-cyan/5 to-transparent' 
                        : 'from-accent-purple/5 to-transparent'
                    } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Animated Icon Container */}
                  <motion.div 
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br ${
                      item.color === 'cyan' 
                        ? 'from-accent-cyan/20 via-accent-cyan/10 to-transparent' 
                        : 'from-accent-purple/20 via-accent-purple/10 to-transparent'
                    } flex items-center justify-center flex-shrink-0 relative overflow-hidden`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Icon Glow */}
                    <motion.div
                      className={`absolute inset-0 ${
                        item.color === 'cyan' ? 'bg-accent-cyan' : 'bg-accent-purple'
                      } opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}
                    />
                    <span className={item.color === 'cyan' ? 'text-accent-cyan' : 'text-accent-purple'}>
                      {item.icon}
                    </span>
                  </motion.div>

                  {/* Text */}
                  <div className="flex-1 relative z-10">
                    <span className="text-sm md:text-base lg:text-lg text-white/90 leading-relaxed group-hover:text-white transition-colors block">
                      {item.text}
                    </span>
                  </div>

                  {/* Badge */}
                  {item.badge && (
                    <motion.span
                      className={`px-2 md:px-3 py-1 text-xs font-bold rounded-full ${
                        item.badge === 'NEW' 
                          ? 'bg-accent-cyan/20 text-accent-cyan' 
                          : 'bg-accent-purple/20 text-accent-purple'
                      }`}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2
                      }}
                    >
                      {item.badge}
                    </motion.span>
                  )}

                  {/* Hover Border Animation */}
                  <motion.div
                    className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${
                      item.color === 'cyan' 
                        ? 'from-accent-cyan to-transparent' 
                        : 'from-accent-purple to-transparent'
                    }`}
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Mega CTA Button */}
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-3 md:gap-4 mt-8 md:mt-12 px-6 md:px-10 py-4 md:py-5 bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-cyan bg-[length:200%] rounded-full font-bold text-base md:text-lg lg:text-xl group overflow-hidden relative shadow-2xl"
              whileHover={{ scale: 1.05, backgroundPosition: '100%' }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 10px 40px rgba(0, 229, 255, 0.3)',
                  '0 10px 60px rgba(123, 97, 255, 0.4)',
                  '0 10px 40px rgba(0, 229, 255, 0.3)'
                ]
              }}
              transition={{
                boxShadow: { duration: 3, repeat: Infinity }
              }}
            >
              <span className="relative z-10">Start Your Journey Today</span>
              <motion.span
                className="relative z-10"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
              </motion.span>
              
              {/* Animated Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              />
            </motion.a>
          </motion.div>

          {/* Right Visual - Ultra Enhanced */}
          <motion.div
            className="relative mt-12 lg:mt-0"
            ref={imageRef}
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="relative group perspective-1000">
              {/* 3D Tilt Container */}
              <motion.div 
                className="relative rounded-3xl overflow-hidden glass-card p-2 md:p-3"
                style={{
                  transform: isHovering 
                    ? `rotateY(${(mousePosition.x - 50) / 10}deg) rotateX(${-(mousePosition.y - 50) / 10}deg)` 
                    : 'rotateY(0deg) rotateX(0deg)',
                  transformStyle: 'preserve-3d'
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Main Image */}
                <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
                    alt="Students studying"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority
                  />
                  
                  {/* Dynamic Gradient Overlay */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent"
                    animate={{
                      opacity: [0.8, 0.6, 0.8]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  
                  {/* Animated Light Beam */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 via-transparent to-accent-purple/20"
                    animate={{
                      opacity: [0, 0.5, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />

                  {/* Center Stats Popup on Hover */}
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.div 
                      className="glass-card px-6 md:px-10 py-6 md:py-8 rounded-3xl text-center backdrop-blur-2xl border border-accent-cyan/30"
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.div 
                        className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent mb-2"
                        animate={{
                          backgroundPosition: ['0%', '100%', '0%']
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity
                        }}
                        style={{ backgroundSize: '200%' }}
                      >
                        10,000+
                      </motion.div>
                      <div className="text-base md:text-lg text-white/90 font-semibold">Success Stories</div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
              
              {/* Mega Floating Stats Cards - Mobile Responsive */}
              <div className="hidden md:block">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="absolute glass-card px-4 md:px-6 py-3 md:py-4 rounded-2xl border border-accent-cyan/20 backdrop-blur-xl"
                    style={{
                      top: index % 2 === 0 ? `${10 + index * 18}%` : 'auto',
                      bottom: index % 2 !== 0 ? `${10 + (index - 1) * 18}%` : 'auto',
                      left: index % 2 === 0 ? '-15%' : 'auto',
                      right: index % 2 !== 0 ? '-15%' : 'auto',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + stat.delay, duration: 0.8 }}
                    whileHover={{ 
                      scale: 1.15, 
                      boxShadow: '0 0 40px rgba(0, 229, 255, 0.5)',
                      borderColor: 'rgba(0, 229, 255, 0.8)',
                      rotate: [0, 5, -5, 0]
                    }}
                    animate={{ 
                      y: [0, -15, 0]
                    }}
                    transition={{
                      y: { 
                        duration: 3 + index * 0.5, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    }}
                  >
                    <motion.div className="flex items-center gap-3">
                      <motion.span 
                        className="text-2xl md:text-3xl"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3
                        }}
                      >
                        {stat.icon}
                      </motion.span>
                      <div>
                        <motion.div 
                          className={`text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                          animate={{
                            scale: [1, 1.1, 1]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.2
                          }}
                        >
                          {stat.value}
                        </motion.div>
                        <div className="text-xs md:text-sm text-white/70 whitespace-nowrap">{stat.label}</div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Rotating Decorative Rings */}
              <motion.div 
                className="absolute -top-8 -left-8 w-32 h-32 md:w-40 md:h-40 border-2 border-accent-purple/30 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute -bottom-8 -right-8 w-40 h-40 md:w-48 md:h-48 border-2 border-accent-cyan/30 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Glowing Orbs */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 md:w-3 md:h-3 rounded-full"
                  style={{
                    top: `${20 + i * 20}%`,
                    right: i % 2 === 0 ? '-6%' : 'auto',
                    left: i % 2 !== 0 ? '-6%' : 'auto',
                    background: i % 2 === 0 ? '#00E5FF' : '#7B61FF'
                  }}
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.3, 1, 0.3],
                    boxShadow: [
                      `0 0 10px ${i % 2 === 0 ? '#00E5FF' : '#7B61FF'}`,
                      `0 0 30px ${i % 2 === 0 ? '#00E5FF' : '#7B61FF'}`,
                      `0 0 10px ${i % 2 === 0 ? '#00E5FF' : '#7B61FF'}`
                    ]
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.4
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Feature Cards - Ultra Premium with Particles */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              <motion.div
                className="glass-card p-6 md:p-8 lg:p-10 rounded-3xl text-center border border-white/5 hover:border-accent-cyan/50 transition-all duration-700 h-full relative overflow-hidden"
                whileHover={{ 
                  y: -15,
                  boxShadow: '0 30px 80px rgba(0, 229, 255, 0.3)'
                }}
              >
                {/* Animated Particles Background */}
                {[...Array(feature.particles)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -100],
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0]
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeOut"
                    }}
                  />
                ))}

                {/* Gradient Background */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10`}
                  transition={{ duration: 0.7 }}
                />
                
                {/* Icon with 3D Effect */}
                <motion.div 
                  className={`w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 mx-auto mb-6 md:mb-8 rounded-2xl md:rounded-3xl bg-gradient-to-br ${feature.gradient} p-[2px] relative`}
                  whileHover={{ 
                    rotate: [0, 360],
                    scale: 1.15
                  }}
                  transition={{ duration: 1 }}
                  animate={{
                    boxShadow: [
                      `0 0 20px rgba(${feature.color === 'blue' ? '59, 130, 246' : feature.color === 'purple' ? '168, 85, 247' : '6, 182, 212'}, 0.3)`,
                      `0 0 40px rgba(${feature.color === 'blue' ? '59, 130, 246' : feature.color === 'purple' ? '168, 85, 247' : '6, 182, 212'}, 0.6)`,
                      `0 0 20px rgba(${feature.color === 'blue' ? '59, 130, 246' : feature.color === 'purple' ? '168, 85, 247' : '6, 182, 212'}, 0.3)`
                    ]
                  }}
                  transition={{
                    boxShadow: { duration: 3, repeat: Infinity }
                  }}
                >
                  <div className="w-full h-full rounded-2xl md:rounded-3xl bg-primary-dark flex items-center justify-center text-white relative overflow-hidden">
                    {/* Icon Pulse */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-30`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0, 0.3, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity
                      }}
                    />
                    {feature.icon}
                  </div>
                </motion.div>

                {/* Content */}
                <motion.h4 
                  className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4 group-hover:text-accent-cyan transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {feature.title}
                </motion.h4>
                <p className="text-sm md:text-base text-white/70 mb-6 md:mb-8 leading-relaxed">
                  {feature.description}
                </p>

                {/* Stat with Counter Animation */}
                <div className="pt-6 md:pt-8 border-t border-white/10">
                  <motion.div 
                    className={`text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent mb-2`}
                    whileHover={{ scale: 1.1 }}
                    animate={{
                      backgroundPosition: ['0%', '100%', '0%']
                    }}
                    transition={{
                      backgroundPosition: { duration: 3, repeat: Infinity }
                    }}
                    style={{ backgroundSize: '200%' }}
                  >
                    {feature.stat}
                  </motion.div>
                  <div className="text-xs md:text-sm text-white/60 font-medium">{feature.statLabel}</div>
                </div>

                {/* Animated Bottom Border */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient}`}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Corner Accents */}
                <motion.div
                  className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 rounded-bl-full`}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className={`absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr ${feature.gradient} opacity-0 group-hover:opacity-20 rounded-tr-full`}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}