import React from 'react';
import { SERVICES } from '../constants';
import { Service } from '../types';
import { ChevronRight } from 'lucide-react';

const ServiceCard: React.FC<{ service: Service; onBookService: (serviceName: string) => void; }> = ({ service, onBookService }) => (
  <div className="glass-card rounded-lg p-6 flex flex-col h-full border-t border-cyan-400/20 hover:border-cyan-400/80 transition-all duration-300 transform hover:-translate-y-2">
    <h3 className="text-xl font-bold text-cyan-400 flex items-center">
      <span className="mr-3 text-2xl">{service.emoji}</span>
      {service.name}
    </h3>
    <p className="text-gray-300 mt-2 flex-grow">{service.description}</p>
    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
      <span className="text-sm text-gray-400">{service.duration}</span>
      <span className="text-lg font-semibold text-white">from €{service.price}</span>
    </div>
    <button onClick={() => onBookService(service.name)} className="mt-4 w-full text-left flex items-center justify-between p-3 bg-cyan-900/50 hover:bg-cyan-800/70 rounded-md text-cyan-300 font-semibold transition-colors">
      <span>Book Service</span>
      <ChevronRight className="h-5 w-5" />
    </button>
  </div>
);

const Services: React.FC<{ onBookService: (serviceName: string) => void; }> = ({ onBookService }) => {
  return (
    <section>
      <div className="container mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Our Services</h2>
          <p className="text-gray-400 mt-2">Precision grooming for the future.</p>
          <div className="mt-4 w-24 h-1 mx-auto bg-cyan-400"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} onBookService={onBookService} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;