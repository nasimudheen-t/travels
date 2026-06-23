import { useState, useEffect } from 'react';
import { Tag, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function FloatingOffers() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Show offer bubble after 4 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const deals = [
    {
      title: 'Maldives Honeymoon package',
      discount: 'Save up to $500',
      tag: 'Limited Time',
      path: '/services/tour-packages',
    },
    {
      title: 'VIP Fast-track Visa Stamping',
      discount: '15% Off Stamping Fee',
      tag: 'Best Seller',
      path: '/services/visa-services',
    },
    {
      title: 'Hajj 2026 Premium Packages',
      discount: 'Early Bird Registration Open',
      tag: 'Holy Journey',
      path: '/services/hajj-umrah',
    },
  ];

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {!isOpen ? (
          /* Floating Badge Button */
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-premium text-white flex items-center justify-center shadow-lg shadow-primary-blue/30 hover:scale-105 transition-transform duration-300 relative border border-white/20 cursor-pointer"
          >
            <Tag className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-gold rounded-full flex items-center justify-center text-[9px] font-bold text-dark-text animate-bounce">
              3
            </span>
          </motion.button>
        ) : (
          /* Floating Luxury Card */
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-80 sm:w-96 glass-card p-6 rounded-[24px] shadow-2xl relative overflow-hidden"
          >
            {/* Top Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-gray-text hover:bg-sky-blue/30 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 mb-4 text-primary-blue">
              <Sparkles className="w-5 h-5 animate-pulse text-accent-gold" />
              <h4 className="font-extrabold text-dark-text">Exclusive Travel Offers</h4>
            </div>

            {/* Deals List */}
            <div className="space-y-3.5">
              {deals.map((deal, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setIsOpen(false);
                    navigate(deal.path);
                  }}
                  className="p-3 bg-light-bg hover:bg-sky-blue/30 border border-custom-border rounded-xl cursor-pointer transition-colors duration-300 group/item flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="text-[9px] bg-primary-blue/10 text-primary-blue font-bold px-2 py-0.5 rounded-full">
                      {deal.tag}
                    </span>
                    <span className="text-xs font-bold text-success-green">{deal.discount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-bold text-dark-text group-hover/item:text-primary-blue transition-colors truncate max-w-[200px]">
                      {deal.title}
                    </h5>
                    <ArrowRight className="w-3.5 h-3.5 text-primary-blue opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all" />
                  </div>
                </div>
              ))}
            </div>

            {/* View All Deals button */}
            <div className="mt-4 pt-3 border-t border-custom-border flex justify-between items-center text-xs">
              <span className="text-gray-text font-medium">Offers expire soon!</span>
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate('/services');
                }}
                className="text-primary-blue font-bold hover:text-secondary-blue flex items-center gap-0.5"
              >
                <span>View Services</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
