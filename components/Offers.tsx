import React, { useState, useEffect } from 'react';
import { OFFERS } from '../constants';
import { Offer } from '../types';

const useCountdown = (expiryDate: string) => {
  const [timeLeft, setTimeLeft] = useState({
    days: '00', hours: '00', minutes: '00', seconds: '00'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(expiryDate).getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const seconds = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [expiryDate]);

  return timeLeft;
};


const OfferCard: React.FC<{ offer: Offer }> = ({ offer }) => {
  const timeLeft = useCountdown(offer.expiryDate);

  return (
    <div className="glass-card rounded-lg p-6 flex flex-col h-full border-t border-magenta-500/20 hover:border-magenta-500/80 transition-all duration-300 transform hover:-translate-y-2" style={{"--tw-border-opacity": "1", borderColor: "rgba(255, 0, 255, var(--tw-border-opacity))"}}>
      <h3 className="text-xl font-bold text-magenta-400" style={{color: '#FF69B4'}}>{offer.title}</h3>
      <p className="text-gray-300 mt-2 flex-grow">{offer.description}</p>
      <div className="my-4">
        <div className="flex justify-around text-center">
            <div><span className="text-3xl font-bold text-white">{timeLeft.days}</span><p className="text-xs text-gray-400">DAYS</p></div>
            <div><span className="text-3xl font-bold text-white">{timeLeft.hours}</span><p className="text-xs text-gray-400">HRS</p></div>
            <div><span className="text-3xl font-bold text-white">{timeLeft.minutes}</span><p className="text-xs text-gray-400">MINS</p></div>
            <div><span className="text-3xl font-bold text-white">{timeLeft.seconds}</span><p className="text-xs text-gray-400">SECS</p></div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-white/10">
        <p className="text-sm text-gray-400 mb-2">{offer.usesLeft} remaining</p>
        <div className="flex justify-center items-center p-3 border-2 border-dashed border-magenta-500 rounded-md">
            <span className="text-lg font-mono text-magenta-400" style={{color: '#FF69B4'}}>{offer.code}</span>
        </div>
      </div>
    </div>
  );
};

const Offers: React.FC = () => {
  return (
    <section>
      <div className="container mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Special Offers</h2>
          <p className="text-gray-400 mt-2">Limited time promotions. Seize the opportunity.</p>
          <div className="mt-4 w-24 h-1 mx-auto bg-magenta-500" style={{background: '#FF00FF'}}></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {OFFERS.map((offer, index) => (
            <OfferCard key={index} offer={offer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;