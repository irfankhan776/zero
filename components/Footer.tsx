

import React from 'react';
import { OPENING_HOURS, SOCIAL_LINKS, ADDRESS } from '../constants';
import LogoIcon from './icons/LogoIcon';
import { Instagram, Facebook } from 'lucide-react';


const Footer: React.FC = () => {
  return (
    <footer className="glass-card border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          
          <div>
            <h4 className="font-bold text-lg text-cyan-400 mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-gray-400">
              {OPENING_HOURS.map(item => (
                 item.day !== 'Monday' && item.day !== 'Sunday' && item.hours !== 'Closed' && (
                    <li key={item.day} className="flex justify-center md:justify-start">
                      <span className="w-32">{item.day}</span>
                      <span>{item.hours}</span>
                    </li>
                 )
              ))}
                <li className="flex justify-center md:justify-start"><span className="w-32">Sun & Mon</span><span>Closed</span></li>
            </ul>
          </div>

          <div className="flex flex-col items-center">
             <LogoIcon className="h-16 w-16 text-cyan-400" />
             <p className="text-gray-400 mt-4 text-center whitespace-pre-line">{ADDRESS.replace(", ", ",\n")}</p>
             <div className="flex space-x-4 mt-4">
                 <a href={SOCIAL_LINKS[0].url} aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Instagram /></a>
                 <a href={SOCIAL_LINKS[1].url} aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Facebook /></a>
             </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg text-cyan-400 mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#reviews" className="text-gray-400 hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#book" className="text-gray-400 hover:text-white transition-colors">Book</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Zero Barbershop. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;