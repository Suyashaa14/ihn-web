import { motion } from 'framer-motion';

interface HeroProps {
  onNavigate: (page: any) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const statsVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.6,
      },
    },
  };

  const statItem = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  };

  return (
    <section className="relative min-h-[620px] bg-gradient-to-b from-brand-900 via-brand-800 to-brand-700 overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>

        {/* Glow effects */}
        <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-radial-gradient from-brand-400/35 to-transparent"></div>
        <div className="absolute -bottom-20 -left-12 w-80 h-80 rounded-full bg-radial-gradient from-gold-400/12 to-transparent"></div>
      </div>

      <motion.div
        className="relative z-10 px-20 py-20 max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 bg-gold-400/15 border border-gold-400/4 text-gold-lt text-xs font-bold uppercase tracking-[2.5px] px-4 py-2 rounded-full mb-6"
          variants={itemVariants}
        >
          ◆ IHN Continuum Care Residence
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tighter mb-6"
          variants={itemVariants}
        >
          Redefining <em className="italic text-gold-lt font-normal">Care Living</em>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="text-lg text-white/68 max-w-2xl mx-auto leading-relaxed mb-10"
          variants={itemVariants}
        >
          Integrated care residence combining medical excellence with compassionate living in the heart of Nepal
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={itemVariants}
        >
          <motion.button
            className="btn-gold"
            onClick={() => onNavigate('contact')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Book a Visit
          </motion.button>
          <motion.button
            className="btn-ghost"
            onClick={() => onNavigate('about')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Learn More
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 bg-white/6 backdrop-blur-md border-t border-white/8"
        variants={statsVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-2 md:grid-cols-4">
          <motion.div className="px-6 py-5 border-r border-white/7 last:border-r-0" variants={statItem}>
            <div className="font-serif text-3xl font-bold text-gold-lt mb-1">25+</div>
            <div className="text-xs text-white/55 uppercase tracking-wide">Years Experience</div>
          </motion.div>
          <motion.div className="px-6 py-5 border-r border-white/7 last:border-r-0" variants={statItem}>
            <div className="font-serif text-3xl font-bold text-gold-lt mb-1">500+</div>
            <div className="text-xs text-white/55 uppercase tracking-wide">Residents Cared</div>
          </motion.div>
          <motion.div className="px-6 py-5 border-r border-white/7 last:border-r-0" variants={statItem}>
            <div className="font-serif text-3xl font-bold text-gold-lt mb-1">24/7</div>
            <div className="text-xs text-white/55 uppercase tracking-wide">Medical Support</div>
          </motion.div>
          <motion.div className="px-6 py-5" variants={statItem}>
            <div className="font-serif text-3xl font-bold text-gold-lt mb-1">98%</div>
            <div className="text-xs text-white/55 uppercase tracking-wide">Satisfaction Rate</div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
