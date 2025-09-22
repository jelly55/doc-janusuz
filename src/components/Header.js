import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Start', href: '#home' },
    { label: 'O mnie', href: '#about' },
    { label: 'O soczewkach', href: '#lens-comparison' },
    { label: 'O zaćmie', href: '#CataractTest' },
    { label: 'Testy', href: '#overview' },
    { label: 'Kontakt', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      if (href === '#testimonials-booking') {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-1/2 transform -translate-x-1/2 w-full max-w-7xl z-50 shadow-sm border border-gray-700 rounded-lg mt-2 transition-all duration-300 ${
      isScrolled ? 'bg-black/20 backdrop-blur-sm' : 'bg-gray-600'
    }`}>
      <div className="px-4 lg:px-6">
        <nav className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <div>
              <div className="text-white font-semibold text-lg">Dr. Janusz Skrzypecki</div>
              <div className="text-gray-300 text-xs uppercase tracking-wide">Specjalista Okulistyki</div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-300 text-sm font-medium hover:text-white transition-colors duration-200 py-2"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <button 
              onClick={() => scrollToSection('#testimonials-booking')}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Umów wizytę
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors duration-200"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="py-4 bg-gray-800 border-t border-gray-600">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left px-4 py-2.5 text-gray-300 text-sm font-medium hover:text-white hover:bg-gray-700 transition-colors duration-200"
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-600 px-4">
              <button 
                onClick={() => {
                  scrollToSection('#AppointmentBookingPage');
                }}
                className="w-full bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
              >
                Umów wizytę
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;