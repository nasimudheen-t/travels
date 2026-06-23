import { Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function CountryCard({ country }) {
  const { name, flag, duration, requirements, type, popularity } = country;
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-[20px] p-6 border border-custom-border hover:border-primary-blue/30 shadow-soft hover:shadow-hover transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl filter drop-shadow-sm">{flag}</span>
          <div>
            <h3 className="font-bold text-dark-text group-hover:text-primary-blue transition-colors duration-300 text-lg">
              {name}
            </h3>
            <span className="text-xs bg-sky-blue text-primary-blue font-semibold px-2.5 py-0.5 rounded-full">
              {type}
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-gray-text block uppercase tracking-wider">Success Rate</span>
          <span className="text-sm font-bold text-success-green">99.2%</span>
        </div>
      </div>

      {/* Processing duration */}
      <div className="flex items-center gap-2 text-xs font-medium text-gray-text bg-light-bg p-3 rounded-xl mb-4">
        <Clock className="w-4 h-4 text-primary-blue" />
        <span>Processing Time: <strong className="text-dark-text">{duration}</strong></span>
      </div>

      {/* Key requirements list */}
      <div className="space-y-2 mb-6">
        <span className="text-[11px] font-semibold text-gray-text block">Required Documents:</span>
        <div className="grid grid-cols-2 gap-2">
          {requirements.map((req, idx) => (
            <div key={idx} className="flex items-center gap-1.5 text-xs text-dark-text/80">
              <CheckCircle2 className="w-3.5 h-3.5 text-success-green flex-shrink-0" />
              <span className="truncate">{req}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate('/services/visa-services')}
        className="w-full bg-light-bg text-dark-text group-hover:bg-primary-blue group-hover:text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all duration-300"
      >
        <span>Apply for Visa</span>
        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </motion.div>
  );
}
