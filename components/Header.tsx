import React, { useState, useEffect } from 'react';
import LogoIcon from './icons/LogoIcon';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<HeaderProps> = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const navLinks = ['Home', 'Services', 'Reviews', 'Book', 'Offers', 'Contact', 'Location'];

  const getHrefForLink = (link: string) => {
    if (link === 'Home') return '#home';
    if (link === 'Location') return '#location';
    return `#${link.toLowerCase()}`;
  };

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    event.preventDefault();
    setActiveLink(link);
    const targetId = getHrefForLink(link).substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 10);

      const headerOffset = 150; 
      let currentSectionId = '';

      const sectionElements = navLinks
        .map(link => document.getElementById(getHrefForLink(link).substring(1)))
        .filter((el): el is HTMLElement => el !== null);

      for (const section of sectionElements) {
        if (section.offsetTop <= scrollPosition + headerOffset) {
          currentSectionId = section.id;
        }
      }

      let newActiveLink = 'Home';
      if (currentSectionId) {
        const formattedId = currentSectionId.charAt(0).toUpperCase() + currentSectionId.slice(1);
        const foundLink = navLinks.find(link => link.toLowerCase() === formattedId.toLowerCase());
        if (foundLink) {
          newActiveLink = foundLink;
        }
      }
      
      if (scrollPosition < (document.getElementById('home')?.clientHeight ?? window.innerHeight) / 2) {
        newActiveLink = 'Home';
      }

      setActiveLink(newActiveLink);
    };

    const debouncedHandleScroll = () => {
      requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', debouncedHandleScroll, { passive: true });
    return () => window.removeEventListener('scroll', debouncedHandleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    const handleResize = () => {
        if (window.innerWidth > 768) {
            setIsMobileMenuOpen(false);
        }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 
        md:bg-transparent md:backdrop-filter-none 
        ${isScrolled ? 'md:bg-slate-950/80 md:backdrop-blur-xl md:border-b md:border-cyan-500/20' : 'md:border-b md:border-transparent'}
        
        /* Mobile-only styles for the top/bottom frame */
        before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-cyan-500/50 before:to-transparent before:opacity-70 md:before:hidden
        after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-cyan-500/50 after:to-transparent after:opacity-70 md:after:hidden
        bg-black/30 backdrop-blur-md
      `}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#home" onClick={(e) => handleNavClick(e, 'Home')} className="flex items-center space-x-2 z-50" aria-label="Zero Barbershop Home">
              <LogoIcon className="h-8 w-8 md:h-10 md:w-10 text-cyan-400" />
              <span className="hidden md:block font-['Orbitron'] text-xl font-bold tracking-wider text-white">ZERO</span>
            </a>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = activeLink === link;
                return (
                  <a
                    key={link}
                    href={getHrefForLink(link)}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`transition-all duration-300 relative group ${
                      isActive
                        ? 'text-cyan-400 drop-shadow-[0_0_6px_rgba(0,255,255,0.6)]'
                        : 'text-gray-300 hover:text-cyan-400 hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.6)]'
                    }`}
                  >
                    {link}
                    <span
                      className={`absolute bottom-[-2px] left-0 h-0.5 bg-cyan-400 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    ></span>
                  </a>
                );
              })}
            </nav>

             {/* Mobile Menu Button */}
            <div className="md:hidden z-50">
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}>
                    {isMobileMenuOpen ? <X className="h-8 w-8 text-white" /> : <Menu className="h-8 w-8 text-white" />}
                </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-30 bg-black/90 backdrop-blur-lg transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <nav className="flex flex-col items-center justify-center h-full w-4/5 max-w-sm mx-auto divide-y divide-cyan-500/20">
          {navLinks.map((link) => (
              <a key={link} href={getHrefForLink(link)} onClick={(e) => handleNavClick(e, link)} className="w-full text-center text-3xl font-bold text-gray-300 hover:text-cyan-400 transition-colors py-5">
              {link}
              </a>
          ))}
          </nav>
      </div>
    </>
  );
};

export default Header;