import { motion } from 'framer-motion';

interface FooterProps {
  onNavigate: (page: any) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const quickLinks = [
    { name: 'About IHN', action: 'about' },
    { name: 'Care Services', action: 'care-services' },
    { name: 'Accommodation', action: 'accommodation' },
    { name: 'Contact', action: 'contact' }
  ];

  const careLevels = [
    'Independent Living',
    'Assisted Living',
    'Memory Care',
    'Skilled Nursing',
    'Palliative Care'
  ];

  const contactInfo = [
    { icon: '📍', text: 'Kathmandu, Nepal' },
    { icon: '📞', text: '+977 1 234 5678' },
    { icon: '✉️', text: 'info@ihn-nepal.org' }
  ];

  const certifications = ['ISO 9001', 'Healthcare Nepal', 'Quality Care', 'Family Approved'];

  return (
    <footer className="bg-brand-900 text-white pt-16 pb-8 px-8 md:px-16">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="font-serif text-2xl font-bold mb-4">
              IH<span className="text-gold-lt">N</span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed mb-6">
              Continuum Care Residence — Nepal's premier integrated healthcare facility, combining medical excellence with compassionate living.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {['📘', '📸', '🐦', '💼'].map((icon, idx) => (
                <motion.div
                  key={idx}
                  className="w-9 h-9 bg-white/6 border border-white/1 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gold-400 hover:border-gold-400 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {icon}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-lt mb-6">Quick Links</h5>
            <div className="space-y-3">
              {quickLinks.map((link, idx) => (
                <div
                  key={idx}
                  className="text-sm text-white/5 cursor-pointer hover:text-white transition-colors duration-300"
                  onClick={() => onNavigate(link.action)}
                >
                  {link.name}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Care Levels */}
          <motion.div variants={itemVariants}>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-lt mb-6">Care Continuum</h5>
            <div className="space-y-3">
              {careLevels.map((level, idx) => (
                <div key={idx} className="text-sm text-white/5">
                  {level}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-lt mb-6">Get in Touch</h5>
            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="text-sm opacity-5 flex-shrink-0 mt-0.5">{info.icon}</span>
                  <span className="text-sm text-white/5 leading-relaxed">{info.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/7 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Certifications */}
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert, idx) => (
                <span
                  key={idx}
                  className="bg-white/6 border border-white/1 text-white/4 text-xs font-semibold px-3 py-1 rounded-md"
                >
                  {cert}
                </span>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-xs text-white/3">
              © 2024 IHN Continuum Care Residence. All rights reserved. | Made with ❤️ in Nepal
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
