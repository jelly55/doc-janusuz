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
    <header className="header-container">
      <div className="header-content">
        <nav className="header-nav">
          {/* Logo Section */}
          <div className="logo-section">
            <div className="logo-content">
              <div className="doctor-name">
                Dr. Janusz Skrzypecki
              </div>
              <div className="doctor-title">
                Specjalista Okulistyki
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="desktop-menu">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="menu-item"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="cta-section">
            <button 
              onClick={() => scrollToSection('#testimonials-booking')}
              className="cta-button"
            >
              Umów wizytę
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-button"
          >
            {isMenuOpen ? <X className="menu-icon" /> : <Menu className="menu-icon" />}
          </button>
        </nav>

        {/* Mobile Menu Dropdown */}
        <div className={`mobile-menu ${isMenuOpen ? 'mobile-menu-open' : 'mobile-menu-closed'}`}>
          <div className="mobile-menu-content">
            <div className="mobile-menu-items">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="mobile-menu-item"
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            {/* Mobile CTA Button */}
            <div className="mobile-cta-section">
              <button 
                onClick={() => {
                  scrollToSection('#testimonials-booking');
                }}
                className="mobile-cta-button"
              >
                Umów wizytę
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .header-container {
          position: fixed;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 32px);
          max-width: 1400px;
          z-index: 50;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          border: 1px solid #dbeafe;
          border-radius: 16px;
          transition: all 0.3s;
          background-color: ${isScrolled ? 'rgba(0, 0, 0, 0.4)' : 'rgba(107, 114, 128, 1)'};
          backdrop-filter: ${isScrolled ? 'blur(12px)' : 'none'};
        }

        .header-content {
          padding: 0 24px;
        }

        .header-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }

        .logo-section {
          display: flex;
          align-items: center;
        }

        .logo-content {
          display: flex;
          flex-direction: column;
        }

        .doctor-name {
          font-weight: 600;
          font-size: 18px;
          color: ${isScrolled ? 'white' : 'white'};
          transition: color 0.3s;
          line-height: 1.2;
          text-shadow: ${isScrolled ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none'};
        }

        .doctor-title {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: ${isScrolled ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.7)'};
          transition: color 0.3s;
          display: none;
          text-shadow: ${isScrolled ? '0 1px 2px rgba(0, 0, 0, 0.3)' : 'none'};
        }

        .desktop-menu {
          display: none;
          align-items: center;
          gap: 32px;
        }

        .menu-item {
          font-size: 16px;
          font-weight: 500;
          color: ${isScrolled ? 'white' : 'rgba(255, 255, 255, 0.9)'};
          background: none;
          border: none;
          cursor: pointer;
          padding: ${isScrolled ? '8px 12px' : '8px 0'};
          transition: all 0.3s;
          position: relative;
          border-radius: ${isScrolled ? '6px' : '0'};
          background-color: ${isScrolled ? 'rgba(0, 0, 0, 0.2)' : 'transparent'};
          text-shadow: ${isScrolled ? '0 1px 2px rgba(0, 0, 0, 0.3)' : 'none'};
        }

        .menu-item:hover {
          color: ${isScrolled ? '#93c5fd' : 'white'};
          background-color: ${isScrolled ? 'rgba(0, 0, 0, 0.3)' : 'transparent'};
        }

        .menu-item:hover::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background-color: #2563eb;
          border-radius: 1px;
        }

        .cta-section {
          display: none;
        }

        .cta-button {
          background-color: ${isScrolled ? '#3b82f6' : '#2563eb'};
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          border: ${isScrolled ? '1px solid #60a5fa' : 'none'};
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: ${isScrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' : '0 2px 4px -1px rgba(0, 0, 0, 0.1)'};
          text-shadow: ${isScrolled ? '0 1px 2px rgba(0, 0, 0, 0.3)' : 'none'};
        }

        .cta-button:hover {
          background-color: ${isScrolled ? '#2563eb' : '#1d4ed8'};
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        .mobile-menu-button {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          background: ${isScrolled ? 'rgba(0, 0, 0, 0.2)' : 'transparent'};
          border: none;
          cursor: pointer;
          color: ${isScrolled ? 'white' : 'rgba(255, 255, 255, 0.9)'};
          transition: all 0.3s;
          border-radius: 8px;
          text-shadow: ${isScrolled ? '0 1px 2px rgba(0, 0, 0, 0.3)' : 'none'};
        }

        .mobile-menu-button:hover {
          color: ${isScrolled ? '#93c5fd' : 'white'};
          background-color: ${isScrolled ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
        }

        .menu-icon {
          width: 20px;
          height: 20px;
        }

        .mobile-menu {
          overflow: hidden;
          transition: all 0.3s ease-in-out;
        }

        .mobile-menu-open {
          max-height: 500px;
          opacity: 1;
          visibility: visible;
        }

        .mobile-menu-closed {
          max-height: 0;
          opacity: 0;
          visibility: hidden;
        }

        .mobile-menu-content {
          padding: 16px 0;
          background-color: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(8px);
          border-top: 1px solid #e5e7eb;
          border-radius: 0 0 16px 16px;
          margin: 0 8px;
        }

        .mobile-menu-items {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .mobile-menu-item {
          display: block;
          width: 100%;
          text-align: left;
          padding: 12px 16px;
          font-size: 16px;
          font-weight: 500;
          color: #374151;
          background: none;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          border-radius: 8px;
        }

        .mobile-menu-item:hover {
          color: #2563eb;
          background-color: #f3f4f6;
        }

        .mobile-cta-section {
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid #e5e7eb;
          padding-left: 16px;
          padding-right: 16px;
        }

        .mobile-cta-button {
          width: 100%;
          background-color: #2563eb;
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        .mobile-cta-button:hover {
          background-color: #1d4ed8;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        /* Responsive breakpoints */
        @media (min-width: 640px) {
          .doctor-title {
            display: block;
          }

          .header-content {
            padding: 0 32px;
          }
        }

        @media (min-width: 1024px) {
          .desktop-menu {
            display: flex;
          }

          .cta-section {
            display: flex;
          }

          .mobile-menu-button {
            display: none;
          }

          .mobile-menu {
            display: none;
          }
        }

        @media (max-width: 1400px) {
          .header-container {
            max-width: 1200px;
          }
        }

        @media (max-width: 1200px) {
          .desktop-menu {
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .header-container {
            top: 4px;
            width: calc(100% - 32px);
          }

          .header-content {
            padding: 0 16px;
          }

          .header-nav {
            height: 45px;
          }

          .doctor-name {
            font-size: 16px;
          }

          .doctor-title {
            font-size: 11px;
          }
        }

        @media (max-width: 480px) {
          .header-container {
            width: calc(100% - 48px);
          }

          .header-content {
            padding: 0 12px;
          }

          .doctor-name {
            font-size: 15px;
          }

          .doctor-title {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;