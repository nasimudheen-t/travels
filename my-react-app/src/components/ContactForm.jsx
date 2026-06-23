import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const services = [
    '✈ Air Ticketing',
    '🌍 Visa Services',
    '🏖 Tour Packages',
    '📑 Visa Stamping & Attestation',
    '🛡 Travel Insurance',
    '🕋 Hajj & Umrah Packages',
    '🛂 Passport Services',
    '🚢 Cruise Ship Tours',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="glass-card p-8 rounded-[24px] shadow-soft relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-sky-blue/20 rounded-bl-full pointer-events-none" />

      {isSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-16 text-center space-y-4"
        >
          <div className="w-16 h-16 bg-success-green/10 text-success-green flex items-center justify-center rounded-full mx-auto">
            <CheckCircle2 className="w-10 h-10 animate-bounce" />
          </div>
          <h3 className="text-2xl font-bold text-dark-text">Message Sent Successfully!</h3>
          <p className="text-gray-text text-sm max-w-sm mx-auto">
            Thank you for contacting LuxeVoyage concierge desk. A travel consultant will reach out to you within the next 2 hours.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-dark-text">Send Us a Message</h3>
            <p className="text-gray-text text-sm">Fill out the form below and our agents will respond promptly.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-bold text-dark-text/80 uppercase tracking-wider block">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-bold text-dark-text/80 uppercase tracking-wider block">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. john@example.com"
                className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs font-bold text-dark-text/80 uppercase tracking-wider block">Phone / WhatsApp</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +1 555 123 4567"
                className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="service" className="text-xs font-bold text-dark-text/80 uppercase tracking-wider block">Select Service</label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary-blue text-dark-text transition-colors"
              >
                <option value="" disabled>Choose a service</option>
                {services.map((srv, idx) => (
                  <option key={idx} value={srv}>{srv}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-bold text-dark-text/80 uppercase tracking-wider block">Message Details</label>
            <textarea
              id="message"
              name="message"
              required
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your travel plans, destinations, and requirements..."
              className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-premium btn-glow py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-sm disabled:opacity-50 transition-all"
          >
            <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
            {!isSubmitting && <Send className="w-4 h-4" />}
          </button>
        </form>
      )}
    </div>
  );
}
