import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageSquare, Compass } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';

export default function Contact() {
  const contactDetails = [
    {
      id: 1,
      title: 'Phone Consultation',
      value: '+1 (800) 123-4567',
      desc: 'Toll-free luxury concierge desk',
      icon: Phone,
    },
    {
      id: 2,
      title: 'WhatsApp Concierge',
      value: '+1 (800) 123-4568',
      desc: 'Instant chats and document uploads',
      icon: MessageSquare,
    },
    {
      id: 3,
      title: 'Email Address',
      value: 'concierge@luxevoyage.com',
      desc: 'Itineraries and booking queries',
      icon: Mail,
    },
    {
      id: 4,
      title: 'Head Office',
      value: 'Suite 500, Prestige Tower, New York',
      desc: 'Mon - Fri: 9:00 AM - 6:00 PM EST',
      icon: MapPin,
    },
  ];

  const travelFaqs = [
    {
      question: 'How far in advance should I book my visa services?',
      answer: 'We recommend starting your visa application process at least 4 to 6 weeks before your scheduled departure date to account for embassy appointment queues and processing delays.',
    },
    {
      question: 'What documents are required for Hajj & Umrah bookings?',
      answer: 'Standard requirements include a passport with at least 6 months validity, passport-size photographs with a white background, vaccination certificate proofs, and visa registration files.',
    },
    {
      question: 'Do you offer custom group holiday discounts?',
      answer: 'Yes, we arrange bespoke group reservations and corporate retreats. Please submit details of your group size in our contact form to receive custom rates.',
    },
    {
      question: 'What is your cancellation and refund policy?',
      answer: 'Cancellation guidelines vary depending on airlines, hotels, and custom packages. We detail specific cancellation windows on each itinerary, and encourage clients to choose travel insurance for added protection.',
    },
  ];

  return (
    <div className="overflow-x-hidden min-h-screen">
      <Navbar />

      {/* Contact Hero Banner */}
      <section className="relative pt-44 pb-28 bg-dark-text text-white overflow-hidden">
        {/* Background Image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
            alt="Contact Banner"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-text via-dark-text/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-widest font-extrabold text-secondary-blue bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full inline-block"
          >
            Connect With Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            Contact Our Concierge
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-xl mx-auto text-sm sm:text-base"
          >
            Have inquiries about flights, visas, or customized holidays? Our travel consultants are on standby to assist you.
          </motion.p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-6 space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold text-dark-text tracking-tight">
                Get In Touch
              </h2>
              <p className="text-gray-text text-sm sm:text-base leading-relaxed">
                Reach out to us via phone, email, or visit our head office. You can also chat directly with our coordinators on WhatsApp for express document updates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <div
                    key={detail.id}
                    className="p-6 bg-light-bg rounded-[20px] border border-custom-border hover:border-primary-blue/20 transition-all duration-300 flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-blue text-primary-blue flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 animate-pulse-slow" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-dark-text text-sm sm:text-base">{detail.title}</h4>
                      <p className="text-primary-blue font-extrabold text-sm sm:text-base truncate max-w-[200px]" title={detail.value}>
                        {detail.value}
                      </p>
                      <p className="text-gray-text text-[11px] font-medium">{detail.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-6 bg-sky-blue/30 rounded-[20px] border border-primary-blue/10 flex items-center gap-4">
              <Clock className="w-6 h-6 text-primary-blue flex-shrink-0" />
              <div className="text-xs sm:text-sm text-dark-text/95">
                <strong>Standard Working Hours: </strong>
                Monday to Friday: 9 AM to 6 PM EST. Saturday: 10 AM to 4 PM. Sunday: Closed.
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Google Map Placeholder (Luxurious Mock Map) */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="w-full h-96 rounded-[30px] overflow-hidden relative shadow-soft border border-custom-border">
            {/* Mock Map graphics */}
            <div className="absolute inset-0 bg-[#e8ecef] flex flex-col items-center justify-center p-6 text-center">
              {/* Grid background styling */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'radial-gradient(#0A66C2 1.5px, transparent 1.5px), radial-gradient(#0A66C2 1.5px, #e8ecef 1.5px)',
                  backgroundSize: '30px 30px',
                  backgroundPosition: '0 0, 15px 15px',
                }}
              />
              
              <div className="relative z-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary-blue/10 text-primary-blue flex items-center justify-center mx-auto shadow-lg animate-float">
                  <Compass className="w-8 h-8 animate-spin-slow" />
                </div>
                <h3 className="text-xl font-bold text-dark-text">Head Office Location</h3>
                <p className="text-gray-text text-sm max-w-sm mx-auto">
                  Suite 500, Prestige Tower, New York, NY. Custom visa centers located in London, Tokyo, and Dubai.
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium px-6 py-2.5 rounded-full text-xs font-semibold inline-block"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* General FAQs */}
      <section className="py-24 bg-light-bg">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-primary-blue bg-sky-blue px-3 py-1.5 rounded-full">
              Common Questions
            </span>
            <h2 className="text-3xl font-extrabold text-dark-text tracking-tight">
              General Travel FAQs
            </h2>
          </div>
          <FAQ faqs={travelFaqs} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
