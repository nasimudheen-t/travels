import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServiceCard({ service }) {
  const { id, title, description, icon: Icon, color = 'bg-sky-blue/30 text-primary-blue' } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-[20px] p-8 shadow-soft shadow-hover relative overflow-hidden flex flex-col justify-between"
    >
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-premium opacity-5 rounded-bl-full group-hover:scale-150 transition-transform duration-500" />
      
      <div>
        <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
          <Icon className="w-7 h-7" />
        </div>

        <h3 className="text-xl font-bold text-dark-text mb-3 group-hover:text-primary-blue transition-colors duration-300">
          {title}
        </h3>

        <p className="text-gray-text text-sm leading-relaxed mb-8">
          {description}
        </p>
      </div>

      <Link
        to={`/services/${id}`}
        className="flex items-center gap-2 text-sm font-semibold text-primary-blue hover:text-secondary-blue transition-colors mt-auto inline-flex group/btn"
      >
        <span>Explore Details</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      </Link>
    </motion.div>
  );
}
