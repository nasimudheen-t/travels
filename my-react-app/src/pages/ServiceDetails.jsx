import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Globe, Map, ShieldCheck, FileText, Ship, Heart, Landmark, CheckCircle, ArrowRight, ShieldAlert } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FAQ from '../components/FAQ';
import ContactForm from '../components/ContactForm';

const servicesDb = {
  'air-ticketing': {
    title: 'Air Ticketing',
    icon: Plane,
    banner: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    overview: 'Experience the ultimate convenience in flight booking. We handle all premium seat reservations, mileage transfers, check-in automation, and baggage security for first-class and business-class travelers.',
    features: [
      'Access to exclusive luxury suites and sleeper pods',
      'Priority airport check-in and fast-track security clearances',
      'VIP airport lounge pass access globally',
      '24/7 flight monitoring and instant rebooking services',
    ],
    benefits: [
      'Eliminate booking errors and seat conflicts',
      'Save time with complete automation of seat assignments and dietary specs',
      'Optimize airline miles and upgrade pathways automatically',
    ],
    steps: [
      { num: '01', title: 'Route Consult', desc: 'Discuss your travel schedule and carrier preferences.' },
      { num: '02', title: 'Suite Selection', desc: 'Secure the most comfortable seating and cabin options.' },
      { num: '03', title: 'Ticketing', desc: 'Immediate luxury e-ticket issuance and lounge passes email.' },
      { num: '04', title: 'Departure Care', desc: 'Automated boarding pass generation and airport concierge check.' },
    ],
    pricing: [
      { name: 'Concierge Booking', price: '$99', desc: 'Individual routing and check-in support.', features: ['1 Route Booking', 'Lounge Pass Assistance', 'Seat Selection', '24/7 Flight Monitoring'] },
      { name: 'Corporate Elite', price: '$499', desc: 'Monthly membership for unlimited bookings.', features: ['Unlimited Bookings', 'Dedicated Support Officer', 'Free Companion Ticket Booking', 'Premium Mileage Tracking'] },
    ],
    faqs: [
      { question: 'Do you charge booking fees?', answer: 'We charge a standard concierge booking fee for individual tickets, which guarantees access to our exclusive contract rates and 24/7 monitoring.' },
      { question: 'Can you secure upgrades using my points?', answer: 'Yes, our team is trained to navigate all airline alliance mileage systems to optimize upgrade eligibility for our clients.' },
    ]
  },
  'visa-services': {
    title: 'Visa Services',
    icon: Globe,
    banner: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    overview: 'Get expert guidance on global entry requirements. We take the anxiety out of visa processing by handling form filings, embassy appointments, and document reviews.',
    features: [
      'Detailed checklist for Schengen, US, UK, Canada, and Asian visas',
      'Exacting reviews to ensure zero errors in application forms',
      'Direct embassy drop-off slot scheduling',
      'Fast-track consultation options for business timelines',
    ],
    benefits: [
      'Minimize visa rejection risks with expert document review',
      'Skip the stress of navigating complicated government portal accounts',
      'Stay updated with automatic SMS and email tracking notifications',
    ],
    steps: [
      { num: '01', title: 'Requirement Audit', desc: 'Analyze entry criteria based on passport and destination.' },
      { num: '02', title: 'File Assembly', desc: 'Compile statements, photos, invitations, and application forms.' },
      { num: '03', title: 'Submission Booking', desc: 'Lock embassy biometrics slots and pay processing fees.' },
      { num: '04', title: 'Visa Stamping', desc: 'Passport collection and secure courier delivery.' },
    ],
    pricing: [
      { name: 'Basic Consult', price: '$149', desc: 'Form check and checklist provision.', features: ['Document Checklist', 'Form Filling Assistance', 'Appointment Booking', 'Email Support'] },
      { name: 'Express Elite', price: '$399', desc: 'VIP document curation and courier coordination.', features: ['Priority Processing', 'Premium Cover Letter Drafting', 'Lobbying & Follow-up Support', 'Free Courier Pick/Drop'] },
    ],
    faqs: [
      { question: 'What is your visa success rate?', answer: 'We maintain a 99.2% success rate across Schengen and UK visa applications through our comprehensive file pre-screen audit.' },
      { question: 'How long does the average processing take?', answer: 'Embassy processing speeds vary between 5 to 15 working days depending on the country, but our team prepares and submits your folder in less than 48 hours.' },
    ]
  },
  'tour-packages': {
    title: 'Tour Packages',
    icon: Map,
    banner: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
    overview: 'Discover the world with private custom itineraries. We coordinate ultra-luxury accommodations, private local guides, and bespoke experiences designed around your tastes.',
    features: [
      'Five-star and boutique luxury resort selections',
      'Private chauffeur transfers in premium fleets',
      'Personal bilingual guides and art historians',
      'Exclusive reservation access to Michelin-starred dining',
    ],
    benefits: [
      'Tailored pacing that adapts to your relaxation style',
      'Access hidden locations and private entries that normal tours miss',
      'Complete peace of mind with host support on call during travel',
    ],
    steps: [
      { num: '01', title: 'Design Concept', desc: 'Share your dream destinations, dates, and hobbies.' },
      { num: '02', title: 'Draft Plan', desc: 'Review a customized day-by-day interactive itinerary.' },
      { num: '03', title: 'Asset Booking', desc: 'Confirm hotels, drivers, guides, and ticket reservation.' },
      { num: '04', title: 'Departure Pack', desc: 'Receive luxury travel kits, itineraries, and destination briefs.' },
    ],
    pricing: [
      { name: 'Bespoke Package', price: 'Custom Quote', desc: 'Curated specifically based on your requirements.', features: ['Custom Itinerary', 'Private Driver Bookings', '5-Star Resort Reservation', 'Dedicated Tour Concierge'] },
    ],
    faqs: [
      { question: 'Can I request adjustments during the tour?', answer: 'Absolutely. Your dedicated LuxeVoyage concierge is on standby to adjust pacing, change activities, or book restaurants on the fly.' },
      { question: 'Are flights included in the tour price?', answer: 'We can package flights together with your land itinerary or keep them separate depending on your preferences.' },
    ]
  },
  'visa-stamping-attestation': {
    title: 'Visa Stamping & Attestation',
    icon: Landmark,
    banner: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    overview: 'Ensure your travel and employment certificates are fully legalized. We navigate foreign ministries, notary publics, and consulates to complete certificates attestation quickly and securely.',
    features: [
      'Apostille certifications for educational, marriage, and corporate files',
      'Chamber of Commerce approvals and state notarization support',
      'Secure document carriage with end-to-end tracking',
      'Direct stamping coordinate for work and residence visas',
    ],
    benefits: [
      'Strict confidentiality and security for legal files',
      'Speedy approvals avoiding consulate queue bottlenecks',
      'Complete legal validity in destination countries',
    ],
    steps: [
      { num: '01', title: 'File Pick-up', desc: 'Secure courier collects your physical documents.' },
      { num: '02', title: 'Notary & Ministry', desc: 'Documents authenticated at local government offices.' },
      { num: '03', title: 'Consulate Stamp', desc: 'Final attestation stamp collected from the embassy.' },
      { num: '04', title: 'Safe Return', desc: 'Courier drops original files back to your office/home.' },
    ],
    pricing: [
      { name: 'Per Document', price: '$89', desc: 'Standard attestation service charge.', features: ['Ministry Attestation', 'Embassy Submission', 'SMS Tracking Updates', 'Insured Document Carriage'] },
    ],
    faqs: [
      { question: 'Are my original passports and degree files safe?', answer: 'Yes. We use only specialized, insured couriers and carry documents in secure, locked files. Our compliance officers supervise every step.' },
    ]
  },
  'travel-insurance': {
    title: 'Travel Insurance',
    icon: ShieldCheck,
    banner: 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=1200&q=80',
    overview: 'Safeguard your health and finances against travel disruptions. We compile policy options that cover emergency medical costs, luggage losses, and cancellations.',
    features: [
      'Up to $10,000,000 international emergency medical coverage',
      'Trip cancellation, interruption, and delay coverage',
      'Baggage loss and flight connection protection',
      'Adventure sports cover upgrades available',
    ],
    benefits: [
      'Financial protection from expensive overseas hospital services',
      'Reclaim lost funds if forced to cancel your trip',
      '24/7 global medical emergency hotline assistance',
    ],
    steps: [
      { num: '01', title: 'Risk Check', desc: 'Assess travel location risks and duration constraints.' },
      { num: '02', title: 'Plan Compare', desc: 'Review plans matching age, visa requirements, and medical history.' },
      { num: '03', title: 'Policy Purchase', desc: 'Generate digital insurance policy number.' },
      { num: '04', title: 'Hotline Setup', desc: 'Integrate emergency contacts list into your dashboard.' },
    ],
    pricing: [
      { name: 'Single Trip Protect', price: '$49', desc: 'Full coverage for up to 14 travel days.', features: ['Medical Cover $1M', 'Trip Cancellation $5K', 'Baggage Cover $1.5K', '24/7 Call Center'] },
      { name: 'Annual Multi-Trip', price: '$249', desc: 'Covers unlimited international trips for a year.', features: ['Unlimited Trips', 'Medical Cover $10M', 'Cancel for Any Reason option', 'VIP Concierge Assist'] },
    ],
    faqs: [
      { question: 'Is this insurance valid for Schengen visa applications?', answer: 'Yes. Our policies meet and exceed all Schengen visa minimum criteria ($30,000 medical coverage equivalent).' },
    ]
  },
  'hajj-umrah': {
    title: 'Hajj & Umrah Packages',
    icon: Heart,
    banner: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    overview: 'Embark on a spiritually enriching pilgrimage. We arrange premium hotel accommodations close to the Holy Mosques in Makkah and Madinah, coordinate pilgrim visas, and provide knowledgeable guides.',
    features: [
      '5-star hotel options facing Haram and Masjid an-Nabawi',
      'Private air-conditioned coaches and Haram train reservations',
      'Guided lectures and spiritual briefing sessions',
      'Bespoke catering and medical team support',
    ],
    benefits: [
      'Minimize walking distances for family seniors',
      'Focus entirely on spiritual prayers while we manage logistics',
      'Ensure proper, compliant execution of all pilgrimage rituals',
    ],
    steps: [
      { num: '01', title: 'Consultation', desc: 'Select travel months, group sizes, and luxury expectations.' },
      { num: '02', title: 'Visa & Flight', desc: 'Issue pilgrim visa stamps and book priority flights.' },
      { num: '03', title: 'Hotel Lock', desc: 'Confirm luxury suites in proximity to the Holy Mosques.' },
      { num: '04', title: 'Ritual Guide', desc: 'Meet tour mentors and board private transit.' },
    ],
    pricing: [
      { name: 'Umrah Premium', price: '$2,800', desc: '10-day luxury Umrah tour package.', features: ['5-Star Hotels', 'Pilgrim Visa Stamp', 'Guided Rituals', 'Luxury Buffet Meals'] },
      { name: 'Hajj VIP Suite', price: '$9,500', desc: 'Full Hajj pilgrimage management program.', features: ['Premium Mina Tents', 'Haram View Rooms', 'Arafat Private Pavilion', '24/7 Medical Companion'] },
    ],
    faqs: [
      { question: 'Are visa stamp fees included in the package?', answer: 'Yes, our listed pricing includes the visa processing, stamping, and standard government registration fees.' },
    ]
  },
  'passport-services': {
    title: 'Passport Services',
    icon: FileText,
    banner: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    overview: 'Take the headache out of passport renewals. We guide you through document requirements, photo standards, appointment slots booking, and application tracking.',
    features: [
      'Assistance with new passports and renewal applications',
      'Correcting details (name change, spelling mistakes)',
      'Lost/damaged passport replacement guidance',
      'Urgent passport processing tracking',
    ],
    benefits: [
      'Verify photos and paperwork to prevent application delays',
      'Expedite renewals before international flights',
      'Secure document tracking till the booklet is delivered',
    ],
    steps: [
      { num: '01', title: 'Audit Check', desc: 'Inspect current passport validity and required updates.' },
      { num: '02', title: 'Form File', desc: 'Complete government passport application files.' },
      { num: '03', title: 'Slot Lock', desc: 'Schedule physical passport biometrics appointment.' },
      { num: '04', title: 'Delivery', desc: 'Follow-up processing and secure passport hand-over.' },
    ],
    pricing: [
      { name: 'Standard Renewal Assist', price: '$79', desc: 'Guided checklist and appointment booking.', features: ['Document Checklist', 'Form Audit', 'Embassy Slot Booking', 'Tracking Updates'] },
    ],
    faqs: [
      { question: 'Can you renew my passport without me visiting?', answer: 'For renewals requiring new biometric photos or fingerprints, you must visit the center, but we arrange VIP lounge queues so you can check-in in under 10 minutes.' },
    ]
  },
  'cruise-tours': {
    title: 'Cruise Ship Tours',
    icon: Ship,
    banner: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
    overview: 'Sail on the world’s most pristine cruise lines. We secure luxury balcony cabins and penthouse suites, arrange gourmet dining packages, and customize shore tours at each stop.',
    features: [
      'VIP bookings on Royal Caribbean, Celebrity, and Silversea cruises',
      'Suite allocations with private butler and concierge access',
      'Tailored shore excursions in small, private groups',
      'Premium onboard beverage, dining, and spa credits',
    ],
    benefits: [
      'Secure choice cabins away from noisy machinery decks',
      'Avoid tour bus crowds during shore explorations',
      'Access contract pricing not available on standard websites',
    ],
    steps: [
      { num: '01', title: 'Route Search', desc: 'Select sailing dates (Mediterranean, Caribbean, Alaska).' },
      { num: '02', title: 'Suite Selection', desc: 'Review deck plans and secure premium balcony rooms.' },
      { num: '03', title: 'Onboard Booking', desc: 'Confirm spa, dining reservation, and beverage packs.' },
      { num: '04', title: 'Port Boarding', desc: 'Luggage registration details and priority boarding vouchers.' },
    ],
    pricing: [
      { name: 'Caribbean luxury', price: 'From $1,499', desc: '7-night cruise package per guest.', features: ['Balcony Stateroom', 'All-Inclusive Meals', 'VIP Port Departure', '$150 Ship Credit'] },
      { name: 'Silversea Suite', price: 'From $4,200', desc: 'Ultra-luxury butler service cruise.', features: ['Owner Suite Room', 'Personal Butler', 'Private Shore Excursion', 'Unlimited Premium Dining'] },
    ],
    faqs: [
      { question: 'What is included in the cruise pricing?', answer: 'Standard ticket price includes your suite, general onboard dining, entertainment, and port taxes. Premium packages include shore tours, butler amenities, and premium drinks.' },
    ]
  }
};

export default function ServiceDetails() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = servicesDb[serviceId];

  // Fallback if service doesn't exist
  if (!service) {
    return (
      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />
        <div className="container mx-auto px-6 py-44 text-center space-y-6">
          <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto animate-bounce" />
          <h1 className="text-3xl font-extrabold text-dark-text">Service Not Found</h1>
          <p className="text-gray-text max-w-sm mx-auto">
            The service path you are looking for does not exist in our luxury directory.
          </p>
          <button
            onClick={() => navigate('/services')}
            className="btn-premium btn-glow px-6 py-2.5 rounded-full text-sm font-semibold"
          >
            Back to Services
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  // Find related services (excluding active service)
  const relatedServices = Object.keys(servicesDb)
    .filter((key) => key !== serviceId)
    .slice(0, 3)
    .map((key) => ({ id: key, title: servicesDb[key].title }));

  return (
    <div className="overflow-x-hidden min-h-screen">
      <Navbar />

      {/* Service Hero Section */}
      <section className="relative pt-44 pb-28 bg-dark-text text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={service.banner}
            alt={service.title}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-text via-dark-text/75 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 space-y-6 text-center lg:text-left">
          <span className="text-xs uppercase tracking-widest font-extrabold text-secondary-blue bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full inline-block">
            Service Details
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            {service.title}
          </h1>
          <p className="text-white/70 max-w-2xl text-sm sm:text-base leading-relaxed mx-auto lg:mx-0">
            {service.overview}
          </p>
        </div>
      </section>

      {/* Core Features & Benefits */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Features & Benefits */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-dark-text tracking-tight border-b border-custom-border pb-4">
                What We Provide
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-blue flex-shrink-0 mt-0.5" />
                    <span className="text-gray-text text-sm sm:text-base leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 bg-light-bg p-8 rounded-[24px] border border-custom-border">
              <h3 className="text-xl font-bold text-dark-text">Key Advantages</h3>
              <div className="space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-blue/10 text-primary-blue flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="text-gray-text text-sm sm:text-base">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Embedded booking form */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-24 bg-light-bg">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-primary-blue bg-sky-blue px-3 py-1.5 rounded-full">
              Workflow
            </span>
            <h2 className="text-3xl font-extrabold text-dark-text tracking-tight">
              Our Processing Timeline
            </h2>
            <p className="text-gray-text text-sm">
              How we manage and stamp your bookings from draft proposal to complete delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-[20px] border border-custom-border shadow-soft relative overflow-hidden group hover:border-primary-blue/30 transition-all duration-300"
              >
                <div className="text-4xl font-extrabold text-primary-blue/15 group-hover:text-primary-blue/30 transition-colors mb-4">
                  {step.num}
                </div>
                <h4 className="font-bold text-dark-text text-lg mb-2">{step.title}</h4>
                <p className="text-gray-text text-xs sm:text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-24 bg-white border-b border-custom-border">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-primary-blue bg-sky-blue px-3 py-1.5 rounded-full">
              Cost Plan
            </span>
            <h2 className="text-3xl font-extrabold text-dark-text tracking-tight">
              Pricing Options
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {service.pricing.map((tier, idx) => (
              <div
                key={idx}
                className="w-full max-w-sm bg-white rounded-[24px] p-8 border border-custom-border shadow-soft flex flex-col justify-between hover:shadow-hover transition-all duration-300"
              >
                <div>
                  <h4 className="text-lg font-bold text-dark-text">{tier.name}</h4>
                  <div className="mt-4 flex items-baseline gap-1 text-primary-blue">
                    <span className="text-3xl font-extrabold">{tier.price}</span>
                  </div>
                  <p className="text-gray-text text-xs mt-2">{tier.desc}</p>
                  
                  <ul className="mt-8 space-y-4 border-t border-custom-border pt-6">
                    {tier.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-center gap-2.5 text-xs sm:text-sm text-dark-text">
                        <CheckCircle className="w-4 h-4 text-primary-blue flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <a
                  href="#contact"
                  className="w-full text-center btn-premium btn-glow py-3 rounded-xl font-bold mt-8 text-sm block"
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion FAQs */}
      <section className="py-24 bg-light-bg">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-primary-blue bg-sky-blue px-3 py-1.5 rounded-full">
              Information Desk
            </span>
            <h2 className="text-3xl font-extrabold text-dark-text tracking-tight">
              Service FAQs
            </h2>
          </div>
          <FAQ faqs={service.faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h3 className="text-xl font-bold text-dark-text text-center mb-8">Other Premium Services</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.id}`}
                className="bg-light-bg hover:bg-sky-blue/30 border border-custom-border rounded-full px-6 py-3 text-xs sm:text-sm font-bold text-primary-blue flex items-center gap-1.5 transition-colors duration-300"
              >
                <span>{rel.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
