
import React, { useState, useEffect } from 'react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (consent !== 'given') {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'given');
    setIsVisible(false);
    // Here you would initialize analytics scripts, e.g., Google Analytics
    console.log("Cookie consent given. Analytics can be initialized.");
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
        <div className="glass-card rounded-lg max-w-4xl mx-auto p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-300 text-center sm:text-left">
                We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
            </p>
            <div className="flex-shrink-0">
                <button 
                    onClick={handleAccept} 
                    className="px-6 py-2 bg-cyan-500 text-black font-bold uppercase tracking-widest text-sm rounded-md neon-glow-button"
                >
                    Accept
                </button>
            </div>
        </div>
    </div>
  );
};

export default CookieConsent;
