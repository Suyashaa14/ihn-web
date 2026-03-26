import { motion } from 'framer-motion';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import CareCards from '../components/sections/CareCards';
import Accommodation from '../components/sections/Accommodation';
import WhyChoose from '../components/sections/WhyChoose';
import Testimonials from '../components/sections/Testimonials';
import CTABand from '../components/sections/CTABand';
import Footer from '../components/Footer';

interface HomePageProps {
  onNavigate: (page: any) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full pt-[76px]"
    >
      <Hero onNavigate={onNavigate} />
      <About onNavigate={onNavigate} />
      <CareCards />
      <Accommodation onNavigate={onNavigate} />
      <WhyChoose />
      <Testimonials />
      <CTABand onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </motion.div>
  );
}
