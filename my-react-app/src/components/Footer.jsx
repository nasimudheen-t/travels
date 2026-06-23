import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Send } from 'lucide-react';

const Facebook = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const Twitter = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const Instagram = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const Linkedin = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our luxury newsletter!');
  };

  return (
    <footer className="bg-dark-text text-white/90 pt-20 pb-8 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-blue/10 rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          
          {/* Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary-blue flex items-center justify-center text-white">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Luxe<span className="text-secondary-blue">Voyage</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Crafting premium travel experiences, visa assistance, flight bookings, and bespoke luxury holidays across the world's most breathtaking destinations.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Linkedin, href: '#' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary-blue hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold tracking-wide text-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Bespoke Packages', path: '/services' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/60 hover:text-secondary-blue hover:translate-x-1.5 inline-block transition-transform duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Luxury Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold tracking-wide text-white">Premium Services</h4>
            <ul className="space-y-3">
              {[
                { name: '✈ Air Ticketing', path: '/services/air-ticketing' },
                { name: '🌍 Visa Services', path: '/services/visa-services' },
                { name: '🏖 Tour Packages', path: '/services/tour-packages' },
                { name: '🛡 Travel Insurance', path: '/services/travel-insurance' },
                { name: '🕋 Hajj & Umrah Packages', path: '/services/hajj-umrah' },
                { name: '🚢 Cruise Ship Tours', path: '/services/cruise-tours' },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/60 hover:text-secondary-blue hover:translate-x-1.5 inline-block transition-transform duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold tracking-wide text-white">Newsletter</h4>
            <p className="text-white/60 text-sm">
              Subscribe to unlock early access to luxury deals, updates, and tailored destinations.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Your email address"
                required
                className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-primary-blue text-white placeholder-white/40 pr-12 transition-colors duration-300"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 w-9.5 h-9.5 rounded-full bg-primary-blue hover:bg-secondary-blue flex items-center justify-center text-white transition-colors duration-300 shadow-lg shadow-primary-blue/30"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 text-secondary-blue flex-shrink-0" />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-secondary-blue flex-shrink-0" />
                <span>concierge@luxevoyage.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-secondary-blue flex-shrink-0" />
                <span>Suite 500, Prestige Tower, New York, NY</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-white/40 gap-4">
          <p>© {currentYear} LuxeVoyage. All rights reserved. Designed for elite travel services.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
