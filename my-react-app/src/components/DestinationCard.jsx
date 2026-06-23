import { Star, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DestinationCard({ destination }) {
  const { title, image, price, location, rating, country } = destination;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group relative rounded-[20px] overflow-hidden bg-white shadow-soft shadow-hover cursor-pointer"
    >
      {/* Image Container with Zoom */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-primary-blue shadow-sm">
          {country}
        </div>
        <div className="absolute top-4 right-4 bg-dark-text/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-accent-gold flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 fill-accent-gold text-accent-gold" />
          <span>{rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Details Area */}
      <div className="p-6 relative">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-dark-text group-hover:text-primary-blue transition-colors duration-300">
            {title}
          </h3>
        </div>
        
        <div className="flex items-center gap-1.5 text-gray-text text-sm mb-4">
          <MapPin className="w-4 h-4 text-primary-blue flex-shrink-0" />
          <span>{location}</span>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-custom-border">
          <div>
            <p className="text-xs text-gray-text">Starting From</p>
            <p className="text-lg font-extrabold text-primary-blue">{price}</p>
          </div>
          <span className="w-10 h-10 rounded-full bg-sky-blue text-primary-blue flex items-center justify-center group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
