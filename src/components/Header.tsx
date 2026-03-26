import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: any) => void;
  isMobileMenuOpen: boolean;
  onMobileMenuToggle: (open: boolean) => void;
}

export default function Header({ currentPage, onNavigate, isMobileMenuOpen, onMobileMenuToggle }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll event
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setIsScrolled(window.scrollY > 50);
    });
  }

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Care Services', page: 'care-services' },
    { label: 'Accommodation', page: 'accommodation' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[76px] transition-all duration-300 ${
        isScrolled
          ? 'bg-white/97 backdrop-blur-[20px] border-b border-brand-600/12 shadow-brand'
          : 'bg-brand-900/97 backdrop-blur-[20px] border-b border-white/8'
      }`}
    >
      <div className="flex items-center justify-between h-full px-12 md:px-5">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3 cursor-pointer flex-shrink-0"
          whileHover={{ scale: 1.02 }}
          onClick={() => onNavigate('home')}
        >
          <div className={`w-10 h-10 rounded-[10px] bg-gradient-to-br from-brand-500 to-brand-400 flex items-center justify-center text-xs font-extrabold text-white border border-white/20`}>
            IHN
          </div>
          <div className="hidden md:block">
            <div className={`font-serif text-[17px] font-bold tracking-[0.3px] leading-tight ${isScrolled ? 'text-brand-900' : 'text-white'}`}>
              IH<span className={isScrolled ? 'text-brand-600' : 'text-gold-lt'}>N</span>
            </div>
            <div className={`text-[9.5px] font-medium tracking-[1.8px] uppercase ${isScrolled ? 'text-text-lt' : 'text-white/45'}`}>
              Continuum Care
            </div>
          </div>
        </motion.div>

        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex gap-0 mx-auto">
          {navItems.map((item) => (
            <motion.button
              key={item.page}
              className={`text-sm font-medium px-3 py-2 rounded-lg transition-all ${
                currentPage === item.page
                  ? isScrolled
                    ? 'bg-brand-100 text-brand-600'
                    : 'bg-white/10 text-white'
                  : isScrolled
                  ? 'text-text-md hover:bg-brand-100 hover:text-brand-600'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
              onClick={() => onNavigate(item.page)}
              whileHover={{ scale: 1.05 }}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        {/* CTA Button - Desktop */}
        <motion.button
          className="hidden md:flex items-center gap-2 bg-gradient-to-br from-gold to-gold-lt text-brand-900 font-bold text-sm px-4 py-2.5 rounded-[9px] shadow-brand hover:shadow-lg hover:shadow-gold/50 transition-all"
          onClick={() => onNavigate('contact')}
          whileHover={{ y: -2 }}
        >
          📅 Book a Visit
        </motion.button>

        {/* Hamburger Menu - Mobile */}
        <button
          className="lg:hidden flex flex-col gap-1 cursor-pointer ml-auto"
          onClick={() => onMobileMenuToggle(!isMobileMenuOpen)}
        >
          <motion.span
            className={`w-5.5 h-0.5 ${isScrolled ? 'bg-brand-900' : 'bg-white'} rounded transition-all`}
            animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          />
          <motion.span
            className={`w-5.5 h-0.5 ${isScrolled ? 'bg-brand-900' : 'bg-white'} rounded transition-all`}
            animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span
            className={`w-5.5 h-0.5 ${isScrolled ? 'bg-brand-900' : 'bg-white'} rounded transition-all`}
            animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-[76px] left-0 right-0 bg-brand-900 border-b border-white/8 md:hidden"
          >
            <div className="flex flex-col p-4">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    currentPage === item.page
                      ? 'bg-white/10 text-white'
                      : 'text-white/80 hover:bg-white/5'
                  }`}
                  onClick={() => {
                    onNavigate(item.page);
                    onMobileMenuToggle(false);
                  }}
                >
                  {item.label}
                </button>
              ))}
              <button
                className="mt-4 w-full bg-gold text-brand-900 font-bold py-3 rounded-lg transition-all"
                onClick={() => {
                  onNavigate('contact');
                  onMobileMenuToggle(false);
                }}
              >
                📅 Book a Visit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
