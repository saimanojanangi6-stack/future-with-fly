'use client';
import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { COUNTRIES } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { 
  GraduationCap, 
  Users, 
  ArrowRight, 
  MapPin, 
  TrendingUp, 
  Award,
  Globe2,
  Sparkles,
  Star
} from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';

export default function Countries() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredCountry, setHoveredCountry] = useState(null);

  return (
    <section 
      id="destinations" 
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white dark:from-primary-darker dark:via-primary-dark dark:to-primary-darker"
    >
      {/* Enhanced Background */}
      <div className="absolute inset-0 -z-10">
        {/* Animated Gradient Orbs */}
        <motion.div 
          className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-blue-500/10 dark:bg-accent-purple/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-cyan-500/10 dark:bg-accent-cyan/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* World Map Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAyYy0yLjIxIDAtNCAxLjc5LTQgNHMxLjc5IDQgNCA0IDQtMS43OSA0LTQtMS43OS00LTQtNHoiIGZpbGw9IiMwMDAiLz48L2c+PC9zdmc+')] bg-repeat" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-100 dark:border-cyan-500/20 mb-6"
          >
            <Globe2 className="w-4 h-4 text-cyan-600 dark:text-accent-cyan" />
            <span className="text-sm font-semibold text-cyan-900 dark:text-cyan-300">
              Top Study Destinations
            </span>
          </motion.div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-white">
            Explore Your Dream{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                Destination
              </span>
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 rounded-full"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Choose from world's top study destinations with universities ranked among the best globally
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          {[
            { icon: <Globe2 className="w-5 h-5" />, value: '25+', label: 'Countries' },
            { icon: <GraduationCap className="w-5 h-5" />, value: '500+', label: 'Universities' },
            { icon: <Users className="w-5 h-5" />, value: '10K+', label: 'Students' },
            { icon: <Award className="w-5 h-5" />, value: '98%', label: 'Success' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-4 rounded-2xl bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-lg"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-2">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Countries Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={staggerContainer}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
          viewport={{ once: true }}
        >
          {COUNTRIES.map((country, index) => {
            const isHovered = hoveredCountry === index;
            
            return (
              <motion.div
                key={country.id}
                variants={staggerItem}
                className="group h-full"
                onHoverStart={() => setHoveredCountry(index)}
                onHoverEnd={() => setHoveredCountry(null)}
              >
                <motion.div
                  className="relative rounded-3xl overflow-hidden bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 h-full hover:border-cyan-300 dark:hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 dark:hover:shadow-cyan-500/20"
                  whileHover={{ y: -10 }}
                >
                  {/* Country Image */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={country.image}
                      alt={country.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
                    
                    {/* Animated Particles */}
                    {isHovered && (
                      <>
                        {[...Array(6)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-cyan-400 rounded-full"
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
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.2
                            }}
                          />
                        ))}
                      </>
                    )}
                    
                    {/* Flag */}
                    <motion.div 
                      className="absolute top-4 right-4 text-5xl md:text-6xl"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      {country.flag}
                    </motion.div>
                    
                    {/* Rank Badge */}
                    <motion.div
                      className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold shadow-lg"
                      whileHover={{ scale: 1.1 }}
                    >
                      #{index + 1} Popular
                    </motion.div>
                    
                    {/* Country Name Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                        {country.name}
                        <motion.div
                          animate={{ rotate: isHovered ? 360 : 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Sparkles className="w-6 h-6 text-yellow-400" />
                        </motion.div>
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Description */}
                    <p className="text-gray-600 dark:text-white/70 mb-6 leading-relaxed">
                      {country.description}
                    </p>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-white dark:from-white/5 dark:to-white/[0.02] border border-gray-200 dark:border-white/10">
                      {/* Universities */}
                      <div className="text-center">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-2">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div className="text-sm text-gray-500 dark:text-white/50 mb-1">
                          Universities
                        </div>
                        <div className="text-xl font-bold text-blue-600 dark:text-cyan-400">
                          {country.universities}
                        </div>
                      </div>

                      {/* Students */}
                      <div className="text-center">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-2">
                          <Users className="w-5 h-5" />
                        </div>
                        <div className="text-sm text-gray-500 dark:text-white/50 mb-1">
                          Students
                        </div>
                        <div className="text-xl font-bold text-purple-600 dark:text-purple-400">
                          {country.students}
                        </div>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="space-y-2 mb-6">
                      {[
                        'World-class education',
                        'Post-study work visa',
                        'Scholarship opportunities'
                      ].map((feature, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span>{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:shadow-cyan-500/50 transition-all group/btn overflow-hidden relative"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.5 }}
                      />
                      <span className="relative z-10">Explore {country.name}</span>
                      <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>

                  {/* Corner Accent */}
                  <motion.div
                    className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-500/20 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16 md:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="max-w-3xl mx-auto p-8 md:p-12 rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 relative overflow-hidden">
            {/* Background Pattern */}
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%),
                                 radial-gradient(circle at 80% 80%, rgba(255,255,255,0.3) 0%, transparent 50%)`
              }}
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />

            <div className="relative z-10">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-white" />
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Not Sure Which Country?
              </h3>
              <p className="text-lg md:text-xl text-white/90 mb-8">
                Get personalized destination recommendations based on your profile and goals
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white text-blue-600 font-bold text-lg shadow-2xl hover:shadow-white/50 transition-all"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Free Country Selection</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}