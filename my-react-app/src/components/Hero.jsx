import { motion } from 'framer-motion';
import { Plane, ArrowRight } from 'lucide-react';
import BookingWidget from './BookingWidget';
import Stats from './Stats';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-light-bg">
      {/* Curved shape overlay background */}
      <div className="absolute top-0 right-0 w-[55%] h-[80%] bg-gradient-premium rounded-bl-[150px] shadow-2xl overflow-hidden hidden lg:block -z-10">
        <img
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1400&q=80"
          alt="Luxury Resort"
          className="w-full h-full object-cover mix-blend-overlay opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/60 via-transparent to-transparent" />
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -12, 0],
          x: [0, 5, 0],
          rotate: [15, 12, 15]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-28 right-[45%] text-primary-blue/30 w-16 h-16 pointer-events-none hidden lg:block"
      >
        <Plane className="w-full h-full" />
      </motion.div>

      {/* Decorative Blob */}
      <div className="absolute left-[-100px] top-[20%] w-[350px] h-[350px] bg-sky-blue/50 rounded-full filter blur-3xl -z-20" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Content */}
        <div className="lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-sky-blue/60 backdrop-blur-md border border-primary-blue/10 px-4 py-1.5 rounded-full"
          >
            <span className="w-2 h-2 rounded-full bg-primary-blue animate-ping" />
            <span className="text-xs font-bold text-primary-blue tracking-wide uppercase">
              Elite Travel Concierge
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-dark-text tracking-tight leading-tight"
          >
            Explore the <br />
            <span className="font-cursive text-5xl sm:text-7xl text-primary-blue inline-block py-1 pr-2 rotate-[-2deg]">
              World
            </span>
            With Confidence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-text text-base sm:text-lg max-w-xl leading-relaxed"
          >
            Book VIP flights, fast-track visa assistance, luxury tour packages, cruise voyages, and get complete travel solutions tailored specifically to you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => navigate('/contact')}
              className="btn-premium btn-glow px-8 py-3.5 rounded-full font-bold text-sm tracking-wide"
            >
              Book Now
            </button>
            <button
              onClick={() => navigate('/services')}
              className="bg-white hover:bg-sky-blue/20 text-primary-blue border border-custom-border px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:shadow-sm"
            >
              Explore Tours
            </button>
          </motion.div>
        </div>

        {/* Floating image layout on Desktop */}
        <div className="lg:col-span-6 relative hidden lg:flex justify-end pr-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-80 h-96 rounded-[30px] shadow-2xl overflow-hidden border-4 border-white"
          >
            <img
              src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=600&q=80"
              alt="Luxury Travel"
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute bottom-6 right-[-20px] bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-custom-border"
          >
            <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold">
              🌟
            </div>
            <div>
              <p className="text-xs text-gray-text font-semibold">Luxury Travel Agent</p>
              <p className="text-sm font-bold text-dark-text">Award Winner 2026</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Booking Widget Container */}
      <div className="container mx-auto px-6 mt-16 lg:mt-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <BookingWidget />
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-6 mt-20">
        <Stats />
      </div>
    </section>
  );
}
