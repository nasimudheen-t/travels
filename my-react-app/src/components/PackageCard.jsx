import { Star, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function PackageCard({ pkg }) {
  const { title, image, duration, price, location, rating, id } = pkg;
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group bg-white rounded-[20px] overflow-hidden shadow-soft shadow-hover flex flex-col h-full"
    >
      {/* Image and Badges */}
      <div className="relative h-64 overflow-hidden flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-primary-blue flex items-center gap-1 shadow-sm">
          <Calendar className="w-3.5 h-3.5" />
          <span>{duration}</span>
        </div>
        <div className="absolute top-4 right-4 bg-dark-text/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-accent-gold flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 fill-accent-gold text-accent-gold" />
          <span>{rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-center gap-1.5 text-gray-text text-xs mb-2">
            <MapPin className="w-3.5 h-3.5 text-primary-blue flex-shrink-0" />
            <span>{location}</span>
          </div>
          <h3 className="text-lg font-bold text-dark-text group-hover:text-primary-blue transition-colors duration-300 mb-4 line-clamp-2">
            {title}
          </h3>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-custom-border mt-auto">
          <div>
            <p className="text-[11px] text-gray-text">Package Price</p>
            <p className="text-xl font-extrabold text-primary-blue">{price}</p>
          </div>
          <button
            onClick={() => navigate(`/services/tour-packages`)}
            className="btn-premium btn-glow text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
