import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Users, Map, Award, Heart } from 'lucide-react';

const CountUpComponent = CountUp.default || CountUp;

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const statsList = [
    { id: 1, number: 10000, suffix: '+', label: 'Happy Travelers', icon: Users },
    { id: 2, number: 150, suffix: '+', label: 'Destinations', icon: Map },
    { id: 3, number: 12, suffix: '+', label: 'Years Experience', icon: Award },
    { id: 4, number: 98, suffix: '%', label: 'Client Satisfaction', icon: Heart },
  ];

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {statsList.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className="glass-card p-6 rounded-2xl shadow-soft text-center hover:shadow-hover group transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-blue/50 text-primary-blue flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Icon className="w-6 h-6" />
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-dark-text tracking-tight mb-2">
              {inView ? (
                <CountUpComponent start={0} end={stat.number} duration={2.5} separator="," />
              ) : (
                '0'
              )}
              <span>{stat.suffix}</span>
            </div>
            <p className="text-sm font-medium text-gray-text">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
