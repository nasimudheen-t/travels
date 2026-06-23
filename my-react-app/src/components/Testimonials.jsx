import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectCreative } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: 'Victoria Sterling',
      role: 'CEO, Sterling Enterprises',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'LuxeVoyage provided an absolutely flawless itinerary for our Maldives retreat. Every transfer, accommodation, and private excursion was curated with impeccable detail. Truly a five-star experience!',
    },
    {
      id: 2,
      name: 'Maximilian Rossi',
      role: 'Private Investor',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'Their visa process service is unmatched. Fast, professional, and entirely stress-free. The concierge desk took care of everything from passport stamping to luxury lounge bookings.',
    },
    {
      id: 3,
      name: 'Elena Rostova',
      role: 'Fine Art Advisor',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'Our family tour around historic Japan was magical. The private guides were exceptionally knowledgeable, and the boutique Ryokans we stayed at were out of this world. Highly recommended!',
    },
    {
      id: 4,
      name: 'David Harrington',
      role: 'Architectural Director',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'Booking our Mediterranean luxury cruise through LuxeVoyage was a masterclass in travel planning. They secured the best suites and arranged exclusive private shore excursions at every port.',
    },
  ];

  return (
    <div className="w-full relative py-8">
      {/* Background Blobs for Swiper */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-sky-blue/40 rounded-full filter blur-3xl -z-10 pointer-events-none" />

      <Swiper
        modules={[Pagination, Autoplay, EffectCreative]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-16"
      >
        {reviews.map((review) => (
          <SwiperSlide key={review.id} className="h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 rounded-[20px] shadow-soft h-full flex flex-col justify-between relative overflow-hidden group hover:shadow-hover"
            >
              {/* Quote Mark Icon */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary-blue/5 group-hover:text-primary-blue/10 transition-colors" />

              <div className="space-y-6">
                {/* Rating stars */}
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent-gold text-accent-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-text text-sm sm:text-base leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-custom-border">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary-blue/20"
                />
                <div>
                  <h4 className="font-bold text-dark-text text-sm sm:text-base">{review.name}</h4>
                  <p className="text-xs text-gray-text font-medium">{review.role}</p>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Swiper Pagination Styling Customization */}
      <style>{`
        .swiper-pagination-bullet {
          background: #0A66C2 !important;
          opacity: 0.2;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}
