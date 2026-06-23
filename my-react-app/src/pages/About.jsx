import { motion } from 'framer-motion';
import { Target, Eye, Compass, Award, ShieldCheck, Heart } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import MinimalNavbar from '../components/MinimalNavbar';
import MinimalFooter from '../components/MinimalFooter';

export default function About() {
  const timeline = [
    {
      year: '2019',
      title: 'Studio Founded',
      desc: 'NEXUS was established in New York as a two-person design studio focused on premium typography interfaces.',
    },
    {
      year: '2021',
      title: 'Vite & React Shift',
      desc: 'Completely transitioned all project frontends to high-performance React architectures and tailwind systems.',
    },
    {
      year: '2024',
      title: 'Award Recognition',
      desc: 'Awarded "Minimalist Design of the Year" by WebCraft Network for elite SaaS client dashboard designs.',
    },
    {
      year: '2026',
      title: 'Next-Gen UI Systems',
      desc: 'Pioneered custom CSS 3D micro-interactions and glassmorphic layouts for premium tech agencies.',
    },
  ];

  const team = [
    {
      name: 'Julian Montgomery',
      role: 'Creative Director & Founder',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&h=300&q=80',
    },
    {
      name: 'Sophia Vance',
      role: 'Lead Frontend Architect',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80',
    },
    {
      name: 'Elena Rostova',
      role: 'UI/UX Design Director',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&h=300&q=80',
    },
    {
      name: 'Alexander Chen',
      role: 'Full Stack Engineer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&h=300&q=80',
    },
  ];

  return (
  <>
    <div className="bg-bg-light text-text-primary min-h-screen overflow-x-hidden font-sans">
      <Helmet>
        <title>About | NEXUS Studio Philosophy & Team</title>
        <meta name="description" content="Discover NEXUS Studio's journey, core principles, and the elite design team creating Apple/Nothing-inspired web interfaces." />
      </Helmet>

      <MinimalNavbar />

      {/* Hero Banner */}
      <section className="relative pt-44 pb-28 bg-white border-b border-border-clean/50 overflow-hidden">
        {/* Subtle Gradient Blobs */}
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] glass-sphere-blur opacity-25 pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-bold tracking-widest text-accent-violet uppercase bg-accent-violet/5 px-3 py-1.5 rounded-full inline-block"
          >
            Our Legacy
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-text-primary leading-tight"
          >
            Crafting Digital Products <br />With Absolute Intent
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            At NEXUS, we build premium websites that balance strict minimalism with fluid user experiences, ensuring your business values stand out.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-extrabold text-text-primary tracking-tight">
              Pioneering High-End Frontend Engineering
            </h2>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
              NEXUS Studio was formed with a single core philosophy: digital products should look as refined as premium hardware. We draw heavy inspiration from product layouts designed by Apple and Nothing — emphasizing whitespace, sharp typography ratios, and responsive animations.
            </p>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
              We operate at the intersection of aesthetic design and robust coding. From wireframing Figma pages to bundling lightweight React applications, we secure optimal conversions and load performance for your brand.
            </p>
            <div className="flex gap-8 pt-6 border-t border-border-clean/60">
              <div>
                <span className="text-3xl font-extrabold text-accent-violet">7+</span>
                <p className="text-[10px] text-text-secondary font-bold uppercase tracking-wider mt-1">Years Active</p>
              </div>
              <div>
                <span className="text-3xl font-extrabold text-accent-violet">50+</span>
                <p className="text-[10px] text-text-secondary font-bold uppercase tracking-wider mt-1">SaaS Launched</p>
              </div>
              <div>
                <span className="text-3xl font-extrabold text-accent-violet">100%</span>
                <p className="text-[10px] text-text-secondary font-bold uppercase tracking-wider mt-1">On-Time Delivery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-[24px] overflow-hidden border border-border-clean shadow-sm h-80">
              <img
                src="https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=400&q=80"
                alt="Studio Working"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-[24px] overflow-hidden border border-border-clean shadow-sm h-80 mt-8">
              <img
                src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=80"
                alt="Pristine Code"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="minimal-card p-8 rounded-[30px] space-y-6"
          >
            <div className="w-10 h-10 bg-accent-violet/5 border border-accent-violet/10 text-accent-violet rounded-xl flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary">Our Mission</h3>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
              To strip away digital bloat and deliver sleek, interactive websites that load instantly, secure visitors, and reflect clean luxury design standards.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="minimal-card p-8 rounded-[30px] space-y-6"
          >
            <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 text-success-green rounded-xl flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary">Our Vision</h3>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
              To design the frontends of tomorrow by combining high-end typography, 3D CSS reflections, and state-of-the-art animations in single-page configurations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
            <span className="text-[11px] font-bold tracking-widest text-accent-violet uppercase bg-accent-violet/5 px-3 py-1.5 rounded-full">
              Growth Journey
            </span>
            <h2 className="text-3xl font-extrabold text-text-primary tracking-tight">
              Our Milestones
            </h2>
          </div>

          <div className="relative border-l border-border-clean max-w-3xl mx-auto pl-8 space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Custom Bullet Indicator */}
                <div className="absolute -left-11 top-1 w-6 h-6 rounded-full bg-white border-2 border-accent-violet/60 shadow-sm flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-violet" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold text-accent-violet bg-accent-violet/5 border border-accent-violet/10 px-3 py-1 rounded-full">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-bold text-text-primary mt-2">{item.title}</h3>
                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
            <span className="text-[11px] font-bold tracking-widest text-accent-violet uppercase bg-accent-violet/5 px-3 py-1.5 rounded-full">
              Leadership
            </span>
            <h2 className="text-3xl font-extrabold text-text-primary tracking-tight">
              Expert Coordinators
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-white rounded-[24px] overflow-hidden border border-border-clean shadow-sm hover:border-accent-violet/20 hover:shadow-md transition-all duration-350 text-center"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-text-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <span className="bg-white/95 text-text-primary text-xs font-bold px-4 py-2 rounded-full cursor-pointer hover:bg-bg-light transition-colors">
                      Profile Link
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-text-primary text-base">{member.name}</h4>
                  <p className="text-[10px] text-text-secondary font-bold mt-1 uppercase tracking-wider">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MinimalFooter />
    </div>
  </>
  );
}
