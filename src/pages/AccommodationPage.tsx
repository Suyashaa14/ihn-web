import { motion } from 'framer-motion';
import Footer from '../components/Footer';

interface AccommodationPageProps {
  onNavigate: (page: any) => void;
}

export default function AccommodationPage({ onNavigate }: AccommodationPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full pt-[76px]"
    >
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-900 to-brand-800">
        <div className="text-center text-white">
          <h1 className="text-5xl font-serif font-bold mb-4">Accommodation</h1>
          <p className="text-xl text-brand-100">Accommodation page is under development</p>
        </div>
      </div>
      <Footer onNavigate={onNavigate} />
    </motion.div>
  );
}
