import { motion } from 'framer-motion';
import { Plane, Globe, Map, ShieldCheck, FileText, Ship, Heart, Landmark } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import CTA from '../components/CTA';

export default function Services() {
  const fullServices = [
    {
      id: 'air-ticketing',
      title: '✈ Air Ticketing',
      description: 'First-class and business-class reservation management. We coordinate seat selections, mileage credits, and VIP lounge passes on elite alliance airlines.',
      icon: Plane,
      color: 'bg-blue-50 text-primary-blue',
    },
    {
      id: 'visa-services',
      title: '🌍 Visa Services',
      description: 'End-to-end tourist and business visa consultations. We review applications, schedule appointments, and coordinate submission packages to embassies.',
      icon: Globe,
      color: 'bg-emerald-50 text-success-green',
    },
    {
      id: 'tour-packages',
      title: '🏖 Tour Packages',
      description: 'Custom-tailored luxury tour programs. Discover hidden destinations with personal guides, luxury transport, and five-star wellness resorts.',
      icon: Map,
      color: 'bg-amber-50 text-accent-gold',
    },
    {
      id: 'visa-stamping-attestation',
      title: '📑 Visa Stamping & Attestation',
      description: 'Assisting in document attestation, legalization, and visa stamp collection from consulates. Highly secure and confidential handling of materials.',
      icon: Landmark,
      color: 'bg-violet-50 text-violet-600',
    },
    {
      id: 'travel-insurance',
      title: '🛡 Travel Insurance',
      description: 'Comprehensive medical cover, trip cancellation reimbursement, baggage loss protections, and emergency evacuation insurance plans.',
      icon: ShieldCheck,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      id: 'hajj-umrah',
      title: '🕋 Hajj & Umrah Packages',
      description: 'Holy pilgrimage travel services. Dedicated hotels close to Haram, guided rituals assistance, and seamless group/private transit options.',
      icon: Heart,
      color: 'bg-teal-50 text-teal-600',
    },
    {
      id: 'passport-services',
      title: '🛂 Passport Services',
      description: 'Prompt coordination for passport updates, name corrections, new booklets, and fast-track processing support.',
      icon: FileText,
      color: 'bg-rose-50 text-rose-500',
    },
    {
      id: 'cruise-tours',
      title: '🚢 Cruise Ship Tours',
      description: 'Luxury ocean liner suites bookings, custom shore excursions planning, and exclusive cabin upgrade privileges on premier fleets.',
      icon: Ship,
      color: 'bg-cyan-50 text-cyan-500',
    },
  ];

  return (
    <div className="overflow-x-hidden min-h-screen">
      <Navbar />

      {/* Services Hero Banner */}
      <section className="relative pt-44 pb-28 bg-dark-text text-white overflow-hidden">
        {/* Background Image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80"
            alt="Services Banner"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-text via-dark-text/85 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-widest font-extrabold text-secondary-blue bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full inline-block"
          >
            What We Do
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            Luxury Travel Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-xl mx-auto text-sm sm:text-base"
          >
            From simple flights to stamp attestations and holy pilgrimages, LuxeVoyage manages your requirements with meticulous precision.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fullServices.map((srv) => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA Section */}
      <section className="py-16 bg-light-bg">
        <div className="container mx-auto px-6">
          <CTA />
        </div>
      </section>

      <Footer />
    </div>
  );
}
