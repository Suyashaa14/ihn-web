import { motion } from 'framer-motion';

const reasons = [
  {
    icon: '🔄',
    title: 'Integrated Care Model',
    description: 'Seamless transitions across all care levels — no need to relocate as needs evolve.',
    gradient: 'from-blue-50 to-blue-100'
  },
  {
    icon: '👨‍⚕️',
    title: 'Expert Clinical Team',
    description: 'Geriatricians, specialist nurses, physiotherapists and social workers working together.',
    gradient: 'from-blue-100 to-blue-200'
  },
  {
    icon: '🏔️',
    title: 'Nepali Healing Context',
    description: "Designed for Nepal's climate, culture and families — not an imported Western model.",
    gradient: 'from-blue-200 to-blue-300'
  },
  {
    icon: '🏨',
    title: 'Hospital Partnerships',
    description: 'Direct referral agreements with leading Kathmandu hospitals for specialist care.',
    gradient: 'from-blue-300 to-blue-400'
  },
];

export default function WhyChoose() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="bg-white py-20 px-8 md:px-16">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div variants={cardVariants} className="section-pill justify-center">
            Why Choose Us
          </motion.div>
          <motion.h2 variants={cardVariants} className="section-h text-4xl md:text-5xl mt-4">
            The IHN <em>Difference</em>
          </motion.h2>
          <motion.p variants={cardVariants} className="section-p max-w-3xl mx-auto mt-6">
            What sets IHN apart is our deep understanding of Nepali culture, family dynamics, and healthcare needs.
            We don't just provide care — we create a healing environment rooted in compassion and respect.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="bg-white border-2 border-border rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:border-brand-300 hover:-translate-y-1 cursor-default"
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${reason.gradient} border border-brand-200 flex items-center justify-center text-3xl mb-4 transition-all duration-300`}>
                {reason.icon}
              </div>

              {/* Content */}
              <h3 className="font-bold text-foreground text-base mb-3">{reason.title}</h3>
              <p className="text-sm text-foreground-md leading-relaxed">{reason.description}</p>

              {/* Hover effect gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-50/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
