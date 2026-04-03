'use client';
import { motion } from 'framer-motion';
import { 
  FaFacebook, 
  FaInstagram, 
  FaLinkedin, 
  FaTwitter 
} from 'react-icons/fa';
import { 
  MdEmail, 
  MdPhone, 
  MdLocationOn 
} from 'react-icons/md';
import { IoAirplane } from 'react-icons/io5';
import { SOCIAL_LINKS, NAV_LINKS } from '@/lib/constants';

export default function Footer() {
  const socialIcons = {
    facebook: FaFacebook,
    instagram: FaInstagram,
    linkedin: FaLinkedin,
    twitter: FaTwitter,
  };

  return (
    <footer className="relative bg-primary-darker border-t border-white/5 overflow-hidden">
      {/* Gradient Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <IoAirplane className="w-6 h-6 text-accent-cyan" />
              <h3 className="text-xl font-bold glow-text">Future with Fly</h3>
            </div>
            <p className="text-white/60 mb-4">
              Your trusted partner for international education. We help students achieve their dreams of studying abroad.
            </p>
            <div className="flex gap-4">
              {Object.entries(socialIcons).map(([key, Icon]) => (
                <motion.a
                  key={key}
                  href={SOCIAL_LINKS[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent-cyan/10 transition-colors"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(0, 229, 255, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} className="text-accent-cyan" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4 text-accent-cyan">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-accent-cyan transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4 text-accent-cyan">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-white/60">Student Visa Assistance</li>
              <li className="text-white/60">University Admissions</li>
              <li className="text-white/60">Scholarship Guidance</li>
              <li className="text-white/60">Career Counseling</li>
              <li className="text-white/60">Test Preparation</li>
              <li className="text-white/60">Post-Arrival Support</li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-4 text-accent-cyan">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/60">
                <MdLocationOn size={18} className="text-accent-cyan mt-1 flex-shrink-0" />
                <span>123 Education Street, Global City, GC 12345</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <MdPhone size={18} className="text-accent-cyan flex-shrink-0" />
                <a href={`tel:${SOCIAL_LINKS.phone}`} className="hover:text-accent-cyan transition-colors">
                  {SOCIAL_LINKS.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <MdEmail size={18} className="text-accent-cyan flex-shrink-0" />
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-accent-cyan transition-colors">
                  {SOCIAL_LINKS.email}
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Future with Fly. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/40 hover:text-accent-cyan transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/40 hover:text-accent-cyan transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/40 hover:text-accent-cyan transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl -z-10" />
    </footer>
  );
}