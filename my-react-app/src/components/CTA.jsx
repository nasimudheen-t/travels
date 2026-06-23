import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plane } from 'lucide-react';

export default function CTA() {
  const navigate = useNavigate();

  return (
    <div className="w-full relative overflow-hidden rounded-[30px] bg-gradient-premium py-20 px-8 sm:px-16 text-center text-white shadow-2xl">
      {/* Decorative Blur Circles */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full filter blur-2xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-blue/30 rounded-full filter blur-3xl translate-x-1/3 translate-y-1/3" />
      
      {/* Floating Plane Indicator */}
      <div className="absolute top-12 right-12 text-white/10 animate-float">
        <Plane className="w-24 h-24 rotate-45" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs uppercase tracking-widest font-extrabold bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full inline-block"
        >
          Special Holiday Offer
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight"
        >
          Book Your Dream Vacation Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/80 text-sm sm:text-lg max-w-xl mx-auto font-medium"
        >
          Get bespoke itineraries, luxury accommodations, fast-track visa services, and expert advice for your next getaway.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-6"
        >
          <button
            onClick={() => navigate('/contact')}
            className="bg-white text-primary-blue hover:text-white hover:bg-white/10 border border-white px-8 py-4 rounded-full text-base font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-2 group"
          >
            <span>Plan My Trip</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
