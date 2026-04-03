'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function GlowCard({ children, className = '', glow = true }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      className={`glass-card rounded-2xl p-8 relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      whileHover={{ 
        scale: 1.02,
        boxShadow: glow ? '0 0 30px rgba(0, 229, 255, 0.3), 0 0 60px rgba(123, 97, 255, 0.2)' : undefined
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Glow effect on hover */}
      {glow && isHovering && (
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-30 rounded-2xl"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 229, 255, 0.3), transparent 40%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.2 }}
        />
      )}
      
      {/* Border gradient */}
      <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-accent-cyan/50 to-accent-purple/50 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
      
      {children}
    </motion.div>
  );
}