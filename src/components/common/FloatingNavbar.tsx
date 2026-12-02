import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, BookOpen, Calendar } from 'lucide-react';

export const FloatingNavbar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 280) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'Invitation', icon: Heart, target: 'hero-section' },
    { label: 'Our Story', icon: BookOpen, target: 'story-section' },
    { label: 'Ceremony & Reply', icon: Calendar, target: 'ceremony-section' },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 25 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 max-w-fit px-3 py-1.5 rounded-full bg-[#FFFDF8]/95 border border-[#B08B3E]/55 backdrop-blur-xl shadow-[0_10px_35px_rgba(42,31,24,0.18)] flex items-center justify-center gap-1.5 text-[#2A1F18] text-xs font-sans tracking-wider uppercase"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => scrollTo(item.target)}
                className="px-3.5 py-1.5 rounded-full hover:bg-[#FAF6EE] active:bg-[#EFE8DC] hover:text-[#6D1D2C] transition-all flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer shrink-0"
              >
                <Icon className="w-3.5 h-3.5 text-[#6D1D2C] shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
