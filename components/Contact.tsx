import React, { useState } from 'react';
import { Mail, Phone, Instagram, Facebook } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PHONE, ADDRESS, SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43144.97500589886!2d9.560195721161358!3d47.2393240897214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479b4797a7a5f889%3A0x2945cb524f5a349c!2sFeldkirch%2C%20Austria!5e0!3m2!1sen!2sus!4v1684262143431!5m2!1sen!2sus`;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formState);
    setFormSubmitted(true);
    // Here you would typically send the form data to a backend service
  };


  return (
    <section>
      <div className="container mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Contact Us</h2>
          <p className="text-gray-400 mt-2">Have any questions? Contact us — we reply super fast.</p>
          <div className="mt-4 w-24 h-1 mx-auto bg-cyan-400"></div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="glass-card rounded-lg p-8">
            <h3 className="text-2xl font-bold text-cyan-400 mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="flex items-center space-x-4 group">
                <Phone className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                <span className="text-gray-300 group-hover:text-white transition-colors">{CONTACT_PHONE}</span>
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center space-x-4 group">
                <Mail className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                <span className="text-gray-300 group-hover:text-white transition-colors">{CONTACT_EMAIL}</span>
              </a>
              <a href={SOCIAL_LINKS[0].url} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group">
                <Instagram className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                <span className="text-gray-300 group-hover:text-white transition-colors">@zerobarbershop_at</span>
              </a>
               <a href={SOCIAL_LINKS[1].url} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group">
                <Facebook className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                <span className="text-gray-300 group-hover:text-white transition-colors">/ZeroBarbershopAT</span>
              </a>
            </div>
             <div className="mt-8 pt-6 border-t border-white/10">
                 {formSubmitted ? (
                    <div className="text-center p-4 rounded-md bg-cyan-900/50 text-cyan-300">
                        <h4 className="font-bold">Message Sent!</h4>
                        <p>Thanks for reaching out. We'll get back to you shortly.</p>
                    </div>
                 ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                         <input type="text" name="name" placeholder="Your Name" required value={formState.name} onChange={handleInputChange} className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500" />
                         <input type="email" name="email" placeholder="Your Email" required value={formState.email} onChange={handleInputChange} className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500" />
                         <textarea name="message" placeholder="Your Message" required rows={4} value={formState.message} onChange={handleInputChange} className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500"></textarea>
                         <button type="submit" className="w-full px-8 py-3 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-md neon-glow-button">Send</button>
                    </form>
                 )}
             </div>
          </div>
          <div id="location" className="relative rounded-lg overflow-hidden border border-white/20 h-44 md:h-96 lg:h-full scroll-mt-20">
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing Zero Barbershop location in Feldkirch, Austria"
            ></iframe>
            {/* Red Location Marker */}
            <div 
              className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-lg -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;