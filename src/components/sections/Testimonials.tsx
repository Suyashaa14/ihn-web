import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    avatar: '👩',
    quote: 'The care at IHN gave my mother back her sense of dignity. The team knows her by name, her preferences, her story — she is not a patient, she is a person.',
    name: 'Priya Sharma',
    role: 'Daughter of Resident, Lalitpur',
  },
  {
    avatar: '👴',
    quote: 'Transitioning from independent to assisted living felt seamless. I never once felt I was losing control — I gained a support network I never had before.',
    name: 'Dr. Ram Bahadur Thapa',
    role: 'Resident, Retired Physician',
  },
  {
    avatar: '👩‍🦳',
    quote: 'The memory care programme has been extraordinary. The staff\'s patience and expertise is unlike anything we found elsewhere in Nepal.',
    name: 'Anita Gurung',
    role: 'Family Member, Kathmandu',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonialVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
  };

  return (
    <section className="bg-brand-50 py-20 px-8 md:px-16 relative">
      {/* Background quote mark */}
      <div className="absolute top-8 left-12 text-9xl text-brand-600 opacity-5 pointer-events-none font-serif">
        "
      </div>

      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="section-pill justify-center"
          >
            Resident Stories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-h text-4xl md:text-5xl mt-4"
          >
            Words from Our <em>Community</em>
          </motion.h2>
        </div>

        {/* Testimonials */}
        <div className="relative min-h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={testimonialVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-center"
            >
              {/* Avatar */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center text-3xl mx-auto mb-6">
                {testimonials[activeIndex].avatar}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-xl md:text-2xl italic text-text leading-relaxed mb-8">
                "{testimonials[activeIndex].quote}"
              </blockquote>

              {/* Author */}
              <div className="font-bold text-brand-600 mb-1">{testimonials[activeIndex].name}</div>
              <div className="text-sm text-text-lt">{testimonials[activeIndex].role}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <motion.div
          className="flex justify-center gap-2 mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          {testimonials.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`transition-all ${
                activeIndex === idx
                  ? 'w-8 h-2 bg-brand-600 rounded'
                  : 'w-2 h-2 bg-brand-300 rounded-full opacity-40 hover:opacity-60'
              }`}
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
