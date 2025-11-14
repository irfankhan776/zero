import React, { useState } from 'react';
import LogoIcon from './icons/LogoIcon';

const Hero: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleBookClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const bookingSection = document.getElementById('book');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-[85vh] md:min-h-screen flex items-center relative overflow-hidden pt-16 md:pt-0">
      <div className="container mx-auto px-6 sm:px-6 lg:px-8">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center md:justify-start motion-safe:animate-fadeIn">
            <LogoIcon className="h-36 w-36 md:h-48 md:w-48 lg:h-64 lg:w-64 text-cyan-400/80 drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]" />
          </div>
          <div className="text-center md:text-left motion-safe:animate-fadeInUp">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black tracking-tight uppercase leading-none bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] md:drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              Zero Barbershop
            </h1>
            <div className="mt-4 max-w-lg mx-auto md:mx-0">
              <p className={`text-base md:text-lg text-gray-300 md:text-neutral-200 transition-all duration-300 leading-relaxed ${!isExpanded ? 'line-clamp-3' : ''}`}>
                Zero Barbershop defines itself as an exclusive men's barbershop that combines craftsmanship and style. In this barbershop, customers experience not only precise haircuts but also a unique atmosphere that exudes masculine luxury. With experienced barbers, bespoke services, and high-quality products, Zero Barbershop offers a premium experience for modern men who value a well-groomed look and an inviting ambiance.
              </p>
              <button onClick={() => setIsExpanded(!isExpanded)} className="text-cyan-400 underline mt-2 text-sm">
                {isExpanded ? 'Read Less' : 'Read More'}
              </button>
            </div>
            <a 
              href="#book" 
              onClick={handleBookClick}
              className="mt-10 inline-block w-full md:w-auto px-8 py-4 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-md neon-glow-button text-base">
              Book Your Experience
            </a>
            <div className="mt-12 max-w-lg mx-auto md:mx-0">
              <div className="luminous-line"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;