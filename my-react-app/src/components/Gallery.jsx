import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X } from 'lucide-react';

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      title: 'Maldives Overwater Villas',
      size: 'h-64 sm:h-96 md:col-span-2 md:row-span-2',
      category: 'Beaches',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
      title: 'Amalfi Coast Skyline',
      size: 'h-64 sm:h-80',
      category: 'Resorts',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
      title: 'Kyoto Zen Temples',
      size: 'h-64 sm:h-80',
      category: 'Culture',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&w=600&q=80',
      title: 'Cappadocia Hot Air Ballooning',
      size: 'h-64 sm:h-96 md:col-span-2',
      category: 'Adventure',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
      title: 'Santorini Sunset Retreats',
      size: 'h-64 sm:h-80',
      category: 'Luxury Resorts',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
      title: 'Swiss Alps Hiking Tours',
      size: 'h-64 sm:h-80',
      category: 'Mountains',
    },
  ];

  return (
    <div className="w-full">
      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            onClick={() => setSelectedImg(img)}
            className={`group relative rounded-[20px] overflow-hidden shadow-soft cursor-pointer ${img.size}`}
          >
            {/* Gallery Image */}
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-xs bg-primary-blue text-white font-semibold px-2.5 py-1 rounded-full self-start mb-2">
                {img.category}
              </span>
              <h4 className="text-lg font-bold text-white mb-2">{img.title}</h4>
              <div className="flex items-center gap-1.5 text-xs text-white/80 font-medium">
                <ZoomIn className="w-4 h-4" />
                <span>Click to expand</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox / Expanded View */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-[20px]"
            >
              <img
                src={selectedImg.src}
                alt={selectedImg.title}
                className="w-full h-auto max-h-[75vh] object-contain rounded-t-[20px]"
              />
              <div className="bg-white/10 backdrop-blur-md p-6 border-t border-white/10">
                <span className="text-xs bg-primary-blue text-white font-semibold px-2.5 py-1 rounded-full self-start mb-1 inline-block">
                  {selectedImg.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedImg.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
