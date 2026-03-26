import { motion } from 'framer-motion';

const roomTypes = [
  {
    icon: '🛏️',
    type: 'Private',
    title: 'Private Suites',
    description: 'Single-occupancy with en-suite bathroom, terrace access and personalised décor.',
    amenities: ['En-suite Bath', 'Private Terrace', 'Smart TV', '24/7 Call'],
    gradient: 'from-blue-800 to-blue-600'
  },
  {
    icon: '🛏',
    type: 'Shared',
    title: 'Companion Rooms',
    description: 'Twin-occupancy with privacy screens, personal storage and garden views.',
    amenities: ['Privacy Screen', 'Personal Storage', 'Garden View'],
    gradient: 'from-blue-700 to-blue-500'
  },
  {
    icon: '🏥',
    type: 'Ward',
    title: 'General Ward',
    description: 'Clinical ward with direct nursing station, full monitoring and emergency response.',
    amenities: ['Monitoring', 'Nurse Station', 'Emergency'],
    gradient: 'from-blue-600 to-blue-400'
  },
];

interface AccommodationProps {
  onNavigate: (page: any) => void;
}

export default function Accommodation({ onNavigate }: AccommodationProps) {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      <motion.div
        className="relative z-10 px-8 md:px-16 py-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div variants={itemVariants} className="section-pill justify-center bg-gold-400/2 border-gold-400/4 text-gold-lt">
            Accommodation
          </motion.div>
          <motion.h2 variants={itemVariants} className="section-h white text-4xl md:text-5xl mt-4">
            Comfortable Living <em>Spaces</em>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-p white max-w-3xl mx-auto mt-6">
            Choose from our range of accommodation options designed to provide comfort, privacy, and accessibility
            for residents at every level of care.
          </motion.p>
        </div>

        {/* Room Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
        >
          {roomTypes.map((room, index) => (
            <motion.div
              key={index}
              className="bg-white/6 backdrop-blur-sm border border-white/1 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/1 hover:border-gold-400/4 hover:-translate-y-2 hover:shadow-2xl"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              {/* Room Image/Icon */}
              <div className={`h-48 flex items-center justify-center text-5xl bg-gradient-to-br ${room.gradient} relative`}>
                {room.icon}

                {/* Room Type Badge */}
                <div className="absolute top-4 left-4 bg-white/15 backdrop-blur-sm border border-white/2 text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
                  {room.type}
                </div>
              </div>

              {/* Room Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{room.title}</h3>
                <p className="text-white/7 text-sm mb-4 leading-relaxed">{room.description}</p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.map((amenity, idx) => (
                    <span
                      key={idx}
                      className="bg-white/1 border border-white/2 text-white/8 text-xs px-3 py-1 rounded-full"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  className="w-full bg-transparent border-2 border-gold-400 text-gold-lt font-semibold py-3 px-6 rounded-xl hover:bg-gold-400 hover:text-blue-900 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('accommodation')}
                >
                  View Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          variants={itemVariants}
        >
          <motion.button
            className="btn-gold"
            onClick={() => onNavigate('accommodation')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore All Accommodations
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}