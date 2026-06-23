import { useState } from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Cpu,
  Database,
  ArrowUpRight,
  CheckCircle2,
  Send,
  Check,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import image1 from "../assets/services/image-1.png"
// Layout components
import MinimalNavbar from "../components/MinimalNavbar";
import MinimalHero from "../components/MinimalHero";
import MinimalFooter from "../components/MinimalFooter";

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  const services = [
    {
      id: 1,
      title: "Air Ticketing",
      desc: "Domestic & international flight bookings at the best prices.",
      image: image1,
    },
    {
    id: 2,
    title: "Visa Services",
    desc: "Fast visa processing with expert guidance.",
    image: "https://media.istockphoto.com/id/2204651674/photo/financial-approval-and-business-agreement-concept-featuring-a-hand-holding-a-seal-stamp-on-a.jpg?s=2048x2048&w=is&k=20&c=63KMy3ynuFuHfVClXPfejMaQt6PEnvWydSP_IqYtBXc=",
  },
     {
    id: 3,
    title: "Tour Packages",
    desc: "Customized holiday packages across the globe.",
    image: "https://images.unsplash.com/photo-1549294413-26f195200c16?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  ];

  const projects = [
    {
      id: 1,
      title: "Linear Dashboard Mockup",
      category: "Web App / Frontend",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      description:
        "An analytical data dashboard containing custom real-time metrics, light/dark modes, and modular panels.",
      link: "#",
    },
    {
      id: 2,
      title: "Aura E-Commerce Platform",
      category: "Product / UI Design",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      description:
        "A minimalist checkout checkout flow featuring instant digital licensing and interactive glass components.",
      link: "#",
    },
  ];

  const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "Share your travel plans, preferred destinations, budget, and travel dates. Our experts help you choose the perfect package.",
  },
  {
    num: "02",
    title: "Travel Planning",
    desc: "We prepare your itinerary, book flights and hotels, arrange transportation, and assist with visa documentation.",
  },
  {
    num: "03",
    title: "Booking & Confirmation",
    desc: "Once approved, we confirm all reservations and provide your travel documents, tickets, and complete itinerary.",
  },
  {
    num: "04",
    title: "Enjoy Your Journey",
    desc: "Travel confidently with 24/7 support throughout your trip, ensuring a smooth and memorable experience.",
  },
];

  const reviews = [
    {
      name: "Victoria Sterling",
      role: "CEO, Sterling Enterprises",
      comment:
        "The minimal layout completely repositioned our SaaS. The spacing, the subtle glass sphere, the animation speed — everything is masterfully curated.",
      avatar: "VS",
    },
    {
      name: "Marcus Vance",
      role: "Founder, Aura Labs",
      comment:
        "Nexus did not just write code; they built a digital experience that mirrors the precision of premium hardware product companies. Outstanding work!",
      avatar: "MV",
    },
  ];

  return (
    <div className="bg-bg-light text-text-primary min-h-screen overflow-x-hidden font-sans antialiased">
      <Helmet>
        <title>NEXUS | Premium Minimal Web Design Studio</title>
        <meta
          name="description"
          content="Premium, modern, minimal landing page inspired by high-end design languages like Apple, Nothing, and Vercel."
        />
      </Helmet>

      <MinimalNavbar />
      <MinimalHero />

      {/* 1. About Section */}
      <section
        id="about"
        className="relative py-28 overflow-hidden bg-gradient-to-b from-[#F8FBFF] via-[#EEF7FF] to-white"
      >
        {/* Background Blur Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#0A66C2]/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#4FA7FF]/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Side */}
            <div className="lg:col-span-5">
              <span className="inline-block px-4 py-2 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] text-xs font-bold uppercase tracking-[0.2em]">
                About Us
              </span>

              <h2 className="mt-6 text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
                Your Trusted <br />
                Travel Partner
              </h2>

              <p className="mt-6 text-gray-600 leading-8 text-lg">
                We make travel effortless with reliable flight bookings, visa
                assistance, holiday packages, and personalized travel services
                for every journey.
              </p>

              <button className="mt-8 px-7 py-3 rounded-full bg-[#0A66C2] text-white font-semibold hover:bg-[#0957A5] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
                Explore More
              </button>
            </div>

            {/* Right Side */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: "Air Ticketing",
                  desc: "Domestic & international flights at the best fares.",
                },
                {
                  title: "Visa Services",
                  desc: "Quick and hassle-free visa assistance worldwide.",
                },
                {
                  title: "Tour Packages",
                  desc: "Customized holidays for families, couples & groups.",
                },
                {
                  title: "24/7 Support",
                  desc: "Dedicated travel experts whenever you need us.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-7 border border-[#DCEBFA] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0A66C2]/10 flex items-center justify-center mb-5 group-hover:bg-[#0A66C2] transition">
                    <CheckCircle2 className="w-6 h-6 text-[#0A66C2] group-hover:text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-7">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {[
              {
                number: "10K+",
                label: "Happy Travelers",
              },
              {
                number: "150+",
                label: "Destinations",
              },
              {
                number: "99%",
                label: "Visa Success",
              },
              {
                number: "15+",
                label: "Years Experience",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl border border-[#DCEBFA] p-8 text-center shadow-sm hover:shadow-lg transition"
              >
                <h3 className="text-4xl font-bold text-[#0A66C2]">
                  {stat.number}
                </h3>

                <p className="mt-2 text-gray-600 text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Services Section */}
      <section
        id="services"
        className="py-28 bg-gradient-to-b from-white via-[#F8FBFF] to-[#EEF7FF]"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block px-4 py-2 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] text-xs font-bold tracking-[0.2em] uppercase">
              Our Services
            </span>

            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-gray-900">
              Everything You Need For
              <span className="text-[#0A66C2]"> Your Journey</span>
            </h2>

            <p className="mt-5 text-gray-600 leading-8">
              From flights to visas, luxury holidays to cruise vacations, we
              make every trip simple and memorable.
            </p>
          </div>

          {/* Service Grid */}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group relative overflow-hidden rounded-[28px] h-[430px] cursor-pointer shadow-xl"
              >
                {/* Background Image */}

                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                {/* Top Badge */}

                <div className="absolute top-6 left-6">
                  <span className="bg-white/20 backdrop-blur-md text-white text-xs px-4 py-2 rounded-full border border-white/20">
                    Premium Service
                  </span>
                </div>

                {/* Content */}

                <div className="absolute bottom-0 p-8">
                  <h3 className="text-3xl font-bold text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-white/80 leading-7 mb-6">{service.desc}</p>

                  <button className="px-6 py-3 rounded-full bg-white text-[#0A66C2] font-semibold hover:bg-[#0A66C2] hover:text-white transition duration-300">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Projects Section */}
   <section
  id="portfolio"
  className="py-28 bg-gradient-to-b from-white via-slate-50 to-white border-t border-slate-200"
>
  <div className="max-w-7xl mx-auto px-6 sm:px-8">
    {/* Section Header */}
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-20">
      <div className="space-y-5">
        <span className="inline-block bg-sky-100 text-sky-700 text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2 rounded-full">
          Explore Destinations
        </span>

        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
          Discover Your
          <br />
          Next Adventure
        </h2>
      </div>

      <p className="max-w-md text-slate-600 leading-7">
        From luxury holidays and family vacations to visa assistance and
        spiritual journeys, we craft seamless travel experiences tailored to
        every traveler.
      </p>
    </div>

    <div className="space-y-28">
      {[
        {
          id: 1,
          category: "International Tours",
          title: "Luxury Europe Vacation",
          description:
            "Experience the charm of Europe with carefully planned itineraries, premium hotels, guided sightseeing, and unforgettable cultural experiences across iconic destinations.",
          image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
          link: "#",
        },
        {
          id: 2,
          category: "Visa Services",
          title: "Fast & Reliable Visa Assistance",
          description:
            "Get professional support for tourist, business, student, and work visas with complete documentation guidance and hassle-free application processing.",
          image:
            "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
          link: "#",
        },
        {
          id: 3,
          category: "Hajj & Umrah",
          title: "Spiritual Journey Packages",
          description:
            "Travel with peace of mind through our carefully organized Hajj and Umrah packages featuring premium accommodations, transportation, and dedicated assistance.",
          image:
            "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=1200&q=80",
          link: "#",
        },
      ].map((project, idx) => {
        const isEven = idx % 2 === 0;

        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`flex flex-col lg:flex-row gap-16 items-center ${
              isEven ? "" : "lg:flex-row-reverse"
            }`}
          >
            {/* Image */}
            <div className="w-full lg:w-1/2 group relative overflow-hidden rounded-3xl bg-white shadow-xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[450px] object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-8">
                <button className="bg-white text-slate-900 font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition">
                  View Details
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2">
              <span className="text-sky-600 uppercase tracking-[0.25em] text-xs font-semibold">
                {project.category}
              </span>

              <h3 className="text-4xl font-bold text-slate-900 mt-4 mb-6">
                {project.title}
              </h3>

              <p className="text-slate-600 leading-8 text-lg mb-8">
                {project.description}
              </p>

              <a
                href={project.link}
                className="inline-flex items-center gap-3 bg-sky-600 hover:bg-sky-700 text-white px-7 py-3 rounded-full font-medium transition duration-300 shadow-lg hover:shadow-xl"
              >
                Explore Package
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
</section>

      {/* 4. Process Section */}
      <section className="py-28 bg-gradient-to-b from-white to-slate-50 border-t border-slate-200">
  <div className="max-w-7xl mx-auto px-6 sm:px-8">
    <div className="text-center max-w-2xl mx-auto space-y-5 mb-20">
      <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-sky-600 bg-sky-100 px-4 py-2 rounded-full">
        Simple Process
      </span>

      <h2 className="text-4xl sm:text-5xl font-bold text-slate-900">
        Your Journey in
        <span className="text-sky-600"> Four Easy Steps</span>
      </h2>

      <p className="text-slate-600 leading-7">
        We make travel planning effortless—from your first inquiry to your safe
        return home. Every detail is handled with care by our experienced travel
        consultants.
      </p>
    </div>

    <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Connecting Line */}
      <div className="hidden lg:block absolute top-12 left-24 right-24 h-[2px] bg-slate-200 -z-10"></div>

      {steps.map((step, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.15 }}
          className="relative bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
        >
          {/* Step Number */}
          <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center text-lg font-bold mb-6 group-hover:bg-sky-600 group-hover:text-white transition">
            {step.num}
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-3">
            {step.title}
          </h3>

          <p className="text-slate-600 leading-7 text-sm">
            {step.desc}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>

      {/* 5. Testimonials Section */}
      <section className="py-28 bg-white border-t border-border-clean/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-xl mx-auto space-y-4 mb-20">
            <span className="text-[11px] font-bold tracking-widest text-accent-violet uppercase bg-accent-violet/5 px-3 py-1.5 rounded-full">
              Kind Words
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              Testimonials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {reviews.map((rev, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-bg-light border border-border-clean/80 rounded-[30px] p-8 space-y-6 shadow-sm hover:border-accent-violet/20 transition-all duration-300"
              >
                <p className="text-text-secondary text-sm sm:text-base leading-relaxed italic">
                  "{rev.comment}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-border-clean/50">
                  <div className="w-10 h-10 rounded-full bg-accent-violet/10 text-accent-violet flex items-center justify-center text-xs font-bold shadow-inner">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-text-secondary font-medium">
                      {rev.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact CTA Section */}
      <section
        id="contact"
        className="py-28 bg-bg-light border-t border-border-clean/50"
      >
        <div className="max-w-3xl mx-auto px-6 text-center space-y-8 flex flex-col items-center">
          <span className="text-[11px] font-bold tracking-widest text-accent-violet uppercase bg-accent-violet/5 px-3 py-1.5 rounded-full">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight max-w-xl leading-tight">
            Let's Build Something Amazing Together.
          </h2>
          <p className="text-text-secondary text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Have a project in mind or looking to hire? Drop me a line below and
            I will respond to you within 24 hours.
          </p>

          {/* Clean minimal form */}
          <div className="w-full bg-white border border-border-clean p-8 rounded-[30px] shadow-sm text-left mt-8 max-w-xl">
            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12 text-center space-y-3"
              >
                <div className="w-12 h-12 bg-emerald-50 text-success-green rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 animate-bounce" />
                </div>
                <h4 className="text-lg font-bold text-text-primary">
                  Request Received
                </h4>
                <p className="text-xs text-text-secondary max-w-xs mx-auto">
                  Thank you for submitting your design proposal. A response will
                  arrive shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="text-[10px] font-extrabold text-text-primary uppercase tracking-wider block"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. John Doe"
                    className="w-full bg-bg-light border border-border-clean rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-accent-violet text-text-primary transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-[10px] font-extrabold text-text-primary uppercase tracking-wider block"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. john@example.com"
                    className="w-full bg-bg-light border border-border-clean rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-accent-violet text-text-primary transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-[10px] font-extrabold text-text-primary uppercase tracking-wider block"
                  >
                    Project Description
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Briefly describe your targets, timelines, and budgets..."
                    className="w-full bg-bg-light border border-border-clean rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-accent-violet text-text-primary transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-text-primary hover:bg-text-primary/95 text-white py-3.5 rounded-xl text-xs font-bold tracking-wide shadow-md flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.01]"
                >
                  <span>Submit Proposal</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
