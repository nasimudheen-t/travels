import { ArrowRight, Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BlogCard({ blog }) {
  const { title, image, date, author, category, readTime } = blog;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-[20px] overflow-hidden shadow-soft shadow-hover flex flex-col h-full cursor-pointer"
    >
      {/* Blog Image */}
      <div className="relative h-56 overflow-hidden flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-primary-blue text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
          {category}
        </div>
      </div>

      {/* Blog Body */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-xs text-gray-text">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{date}</span>
            </span>
            <span>•</span>
            <span>{readTime}</span>
          </div>

          <h3 className="text-lg font-bold text-dark-text group-hover:text-primary-blue transition-colors duration-300 line-clamp-2 leading-snug">
            {title}
          </h3>
        </div>

        <div className="flex justify-between items-center pt-6 border-t border-custom-border mt-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-sky-blue text-primary-blue font-bold text-xs flex items-center justify-center">
              {author.split(' ').map(n => n[0]).join('')}
            </div>
            <span className="text-xs font-semibold text-dark-text">{author}</span>
          </div>
          <span className="text-xs font-bold text-primary-blue flex items-center gap-1 group-hover:text-secondary-blue transition-colors">
            <span>Read More</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
