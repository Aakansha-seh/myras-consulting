import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Calendar } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBooking = () => {
    navigate(`${location.pathname}?book=true`);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-end gap-3 pointer-events-auto"
          >
            {/* Breathing Book Advisory button */}
            <motion.button
              onClick={openBooking}
              animate={{
                boxShadow: [
                  '0 4px 12px rgba(20, 184, 166, 0.15)',
                  '0 4px 20px rgba(20, 184, 166, 0.35)',
                  '0 4px 12px rgba(20, 184, 166, 0.15)'
                ]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-950 text-white border border-slate-800 hover:border-teal-500/30 rounded-full text-xs font-bold shadow-2xl hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition cursor-pointer select-none"
            >
              <Calendar className="h-3.5 w-3.5 text-teal-400 animate-pulse" />
              <span>Book Advisory</span>
            </motion.button>

            {/* Back to Top button */}
            <button
              onClick={scrollToTop}
              className="h-10 w-10 bg-white border border-slate-200 text-slate-700 hover:text-teal-600 hover:border-teal-500/20 rounded-full flex items-center justify-center shadow-lg hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition cursor-pointer select-none"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
