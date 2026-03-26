import { motion } from 'framer-motion';

const careServices = [
  {
    icon: '🏡',
    title: 'Independent Living',
    description: 'Full autonomy with on-call support. Community living with peace of mind for active seniors.',
    color: 'from-blue-50 to-blue-100',
    gradientFrom: '#eff6ff',
    gradientTo: '#dbeafe',
  },
  {
    icon: '🤝',
    title: 'Assisted Living',
    description: 'Daily assistance with activities of living, medication management and wellness checks.',
    color: 'from-blue-100 to-blue-200',
    gradientFrom: '#dbeafe',
    gradientTo: '#bfdbfe',
  },
  {
    icon: '🧠',
    title: 'Memory Care',
    description: 'Structured, secure environment for residents with dementia and cognitive challenges.',
    color: 'from-blue-200 to-blue-300',
    gradientFrom: '#bfdbfe',
    gradientTo: '#93c5fd',
  },
  {
    icon: '💉',
    title: 'Skilled Nursing',
    description: '24/7 clinical nursing for complex medical needs, IV therapy and post-surgical recovery.',
    color: 'from-blue-300 to-blue-400',
    gradientFrom: '#93c5fd',
    gradientTo: '#60a5fa',
  },
  {
    icon: '🕊️',
    title: 'Palliative Care',
    description: 'Comfort-focused care prioritising dignity, pain management and family support.',
    color: 'from-blue-400 to-blue-500',
    gradientFrom: '#60a5fa',
    gradientTo: '#3b82f6',
  },
];

export default function CareCards() {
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
            Care Continuum
          </motion.div>
          <motion.h2 variants={cardVariants} className="section-h text-4xl md:text-5xl mt-4">
            Five Levels of <em>Personalised Care</em>
          </motion.h2>
          <motion.p variants={cardVariants} className="section-p max-w-3xl mx-auto mt-6">
            Our continuum of care ensures that residents receive the appropriate level of support as their needs evolve,
            maintaining dignity and quality of life at every stage.
          </motion.p>
        </div>

        {/* Care Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4"
          variants={containerVariants}
        >
          {careServices.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white border-2 border-border rounded-xl p-5 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-brand-300 relative overflow-hidden group"
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
            >
              {/* Gradient overlay on hover */}
              <div
                className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${service.gradientFrom}, ${service.gradientTo})`,
                }}
              ></div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 border border-brand-200 flex items-center justify-center mb-4 text-2xl relative z-10">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="font-bold text-foreground text-sm mb-2 relative z-10">{service.title}</h3>
              <p className="text-xs text-foreground-md leading-relaxed relative z-10">{service.description}</p>

              {/* Bottom gradient bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-gold-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
