'use client';
import { motion, useInView } from 'framer-motion';
import { useState, useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageCircle, 
  Clock,
  CheckCircle2,
  Sparkles,
  Globe2,
  Calendar,
  Video,
  HeadphonesIcon
} from 'lucide-react';
import Button from '@/components/Button';
import { slideLeft, slideRight } from '@/lib/animations';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        country: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      value: SOCIAL_LINKS.phone,
      link: `tel:${SOCIAL_LINKS.phone}`,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: SOCIAL_LINKS.email,
      link: `mailto:${SOCIAL_LINKS.email}`,
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Address',
      value: '123 Education Street, Global City, GC 12345',
      link: 'https://maps.google.com',
      color: 'from-cyan-500 to-teal-500'
    }
  ];

  const quickActions = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'WhatsApp',
      subtitle: 'Instant messaging',
      link: SOCIAL_LINKS.whatsapp,
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'Video Call',
      subtitle: 'Schedule a meeting',
      link: '#video-call',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Book Appointment',
      subtitle: 'Free consultation',
      link: '#booking',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-primary-dark dark:via-primary-darker dark:to-primary-dark"
    >
      {/* Enhanced Background */}
      <div className="absolute inset-0 -z-10">
        {/* Animated Gradient Orbs */}
        <motion.div 
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 dark:bg-accent-cyan/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 dark:bg-accent-purple/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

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
            <HeadphonesIcon className="w-4 h-4 text-cyan-600 dark:text-accent-cyan" />
            <span className="text-sm font-semibold text-cyan-900 dark:text-cyan-300">
              24/7 Support Available
            </span>
          </motion.div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-white">
            Let's Make Your Dream{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Come True
              </span>
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-full"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to start your journey? Get in touch with our expert counselors today
          </p>
        </motion.div>

        {/* Quick Contact Options */}
        <motion.div
          className="grid sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          {quickActions.map((action, index) => (
            <motion.a
              key={index}
              href={action.link}
              className="relative group rounded-2xl bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-6 text-center overflow-hidden hover:border-cyan-300 dark:hover:border-cyan-500/50 transition-all hover:shadow-xl"
              whileHover={{ y: -5, scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                {action.icon}
              </div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                {action.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {action.subtitle}
              </p>
            </motion.a>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-7xl mx-auto">
          
          {/* Contact Form */}
          <motion.div
            {...slideRight}
            viewport={{ once: true }}
          >
            <div className="relative rounded-3xl bg-white dark:bg-white/5 backdrop-blur-2xl border border-gray-200 dark:border-white/10 p-8 md:p-10 shadow-2xl">
              {/* Form Header */}
              <div className="mb-8">
                <h3 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
                  Send us a Message
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Fill out the form and we'll get back to you within 24 hours
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-6 py-4 text-gray-900 dark:text-white placeholder-transparent peer focus:border-cyan-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all"
                    placeholder="Your Name"
                  />
                  <label
                    className={`absolute left-6 transition-all pointer-events-none ${
                      formData.name || focusedField === 'name'
                        ? '-top-3 text-sm text-cyan-600 dark:text-cyan-400 bg-white dark:bg-primary-darker px-2'
                        : 'top-4 text-gray-500 dark:text-white/50'
                    }`}
                  >
                    Your Name *
                  </label>
                </div>

                {/* Email & Phone Grid */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-6 py-4 text-gray-900 dark:text-white placeholder-transparent peer focus:border-cyan-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all"
                      placeholder="Email Address"
                    />
                    <label
                      className={`absolute left-6 transition-all pointer-events-none ${
                        formData.email || focusedField === 'email'
                          ? '-top-3 text-sm text-cyan-600 dark:text-cyan-400 bg-white dark:bg-primary-darker px-2'
                          : 'top-4 text-gray-500 dark:text-white/50'
                      }`}
                    >
                      Email *
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-6 py-4 text-gray-900 dark:text-white placeholder-transparent peer focus:border-cyan-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all"
                      placeholder="Phone Number"
                    />
                    <label
                      className={`absolute left-6 transition-all pointer-events-none ${
                        formData.phone || focusedField === 'phone'
                          ? '-top-3 text-sm text-cyan-600 dark:text-cyan-400 bg-white dark:bg-primary-darker px-2'
                          : 'top-4 text-gray-500 dark:text-white/50'
                      }`}
                    >
                      Phone *
                    </label>
                  </div>
                </div>

                {/* Country */}
                <div className="relative">
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-6 py-4 text-gray-900 dark:text-white focus:border-cyan-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select Destination Country</option>
                    <option value="usa">🇺🇸 United States</option>
                    <option value="uk">🇬🇧 United Kingdom</option>
                    <option value="canada">🇨🇦 Canada</option>
                    <option value="australia">🇦🇺 Australia</option>
                    <option value="germany">🇩🇪 Germany</option>
                    <option value="newzealand">🇳🇿 New Zealand</option>
                  </select>
                  <Globe2 className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows="5"
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-6 py-4 text-gray-900 dark:text-white placeholder-transparent peer focus:border-cyan-500 dark:focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all resize-none"
                    placeholder="Your Message"
                  />
                  <label
                    className={`absolute left-6 transition-all pointer-events-none ${
                      formData.message || focusedField === 'message'
                        ? '-top-3 text-sm text-cyan-600 dark:text-cyan-400 bg-white dark:bg-primary-darker px-2'
                        : 'top-4 text-gray-500 dark:text-white/50'
                    }`}
                  >
                    Your Message *
                  </label>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                    isSuccess
                      ? 'bg-green-500 text-white'
                      : 'bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white hover:shadow-2xl hover:shadow-cyan-500/50'
                  }`}
                  whileHover={!isSubmitting && !isSuccess ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting && !isSuccess ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      <span>Sending...</span>
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle2 className="w-6 h-6" />
                      <span>Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>

              {/* Trust Badge */}
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Your information is safe and secure</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            {...slideLeft}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Info Cards */}
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                className="group relative rounded-3xl bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-6 md:p-8 flex items-start gap-6 overflow-hidden hover:border-cyan-300 dark:hover:border-cyan-500/50 transition-all hover:shadow-2xl"
                whileHover={{ x: 10, scale: 1.02 }}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                
                <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg`}>
                  {info.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
                    {info.title}
                  </h4>
                  <p className="text-gray-600 dark:text-white/70 font-medium">
                    {info.value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Business Hours */}
            <motion.div
              className="rounded-3xl bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 p-8 text-white relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Background Pattern */}
              <motion.div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)`
                }}
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-8 h-8" />
                  <h4 className="text-2xl font-bold">Business Hours</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-white/20">
                    <span className="font-medium">Monday - Friday</span>
                    <span className="font-bold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/20">
                    <span className="font-medium">Saturday</span>
                    <span className="font-bold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Sunday</span>
                    <span className="font-bold">Closed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}