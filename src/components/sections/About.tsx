import { motion } from 'framer-motion';

interface AboutProps {
  onNavigate: (page: any) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <>
      {/* Nepali Dhaka Pattern Divider */}
      <div className="h-[8px] bg-repeat-x" style={{
        backgroundImage: `repeating-linear-gradient(90deg,
          #2563C0 0, #2563C0 10px,
          #C8932A 10px, #C8932A 12px,
          #2563C0 12px, #2563C0 22px,
          #B91C1C 22px, #B91C1C 24px,
          #2563C0 24px, #2563C0 34px,
          #C8932A 34px, #C8932A 36px
        )`
      }} />

      <section className="bg-gradient-to-br from-white via-brand-50 to-white">
        <motion.div
          className="max-w-7xl mx-auto px-8 md:px-16 py-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Visual Side */}
            <motion.div className="relative" variants={itemVariants}>
              <div className="relative h-96 bg-gradient-to-br from-brand-800 to-brand-600 rounded-3xl overflow-hidden flex items-center justify-center">
                {/* Mandala Pattern */}
                <div className="relative">
                  <div className="w-40 h-40 rounded-full border-2 border-gold-400/3 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border border-gold-400/2 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full border border-white/12 flex items-center justify-center">
                        <div className="text-5xl">॰</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Stats */}
                <motion.div
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
                      <span className="text-brand-600 text-lg">🏥</span>
                    </div>
                    <div>
                      <div className="font-serif text-2xl font-bold text-brand-600">25+</div>
                      <div className="text-xs text-foreground-md">Years of Care</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -top-6 -right-6 bg-brand-900 rounded-2xl p-4 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">👥</div>
                    <div className="text-white">
                      <div className="font-serif text-xl font-bold">500+</div>
                      <div className="text-xs text-white/7">Happy Residents</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Content Side */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-600 text-xs font-bold uppercase tracking-[2.5px] px-3 py-1.5 rounded-full mb-4">
                ◆ About IHN
              </div>

              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tighter mb-6">
                Compassionate Care in the Heart of <em className="italic text-brand-600 font-normal">Nepal</em>
              </h2>

              <p className="text-base text-foreground-md leading-relaxed mb-8 max-w-xl">
                IHN Continuum Care Residence represents a new paradigm in healthcare living. We combine world-class medical facilities with the warmth of home, creating an environment where residents thrive under the care of dedicated healthcare professionals.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-brand-600 text-sm">✓</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-1">24/7 Medical Care</div>
                    <div className="text-sm text-foreground-md">Round-the-clock professional healthcare support</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-brand-600 text-sm">✓</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-1">Cultural Integration</div>
                    <div className="text-sm text-foreground-md">Nepali traditions and modern care combined</div>
                  </div>
                </div>
              </div>

              <motion.button
                className="btn-primary"
                onClick={() => onNavigate('about')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Discover Our Story
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
