import { motion } from 'framer-motion';

interface CTABandProps {
  onNavigate: (page: any) => void;
}

export default function CTABand({ onNavigate }: CTABandProps) {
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
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="bg-gradient-to-br from-brand-800 to-brand-700 py-20 px-8 md:px-16 relative overflow-hidden">
      {/* Decorative circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-20 -right-20 w-64 h-64 border border-gold-400/1 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-16 -left-16 w-56 h-56 border border-white/6 rounded-full"
      />

      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <motion.h2
          variants={itemVariants}
          className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
        >
          Ready to Begin Your <em className="italic text-gold-lt font-normal">Care Journey</em>?
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-lg text-white/7 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Take the first step towards compassionate, comprehensive care. Our admissions team is here to guide you through every aspect of joining our community.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            className="btn-gold"
            onClick={() => onNavigate('contact')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Schedule a Visit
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
    </section>
  );
}
