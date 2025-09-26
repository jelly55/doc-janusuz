import React, { useEffect, useState } from 'react';
import { Users, Award } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '96px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated square box pattern background */}
      <div 
        className="grid-background"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            linear-gradient(90deg, #9ca3af 1px, transparent 1px),
            linear-gradient(180deg, #9ca3af 1px, transparent 1px)
          `,
          backgroundSize: '33.6px 33.6px',
          maskImage: `
            linear-gradient(to right, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 100%),
            linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0) 100%)
          `,
          WebkitMaskImage: `
            linear-gradient(to right, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 100%),
            linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0) 100%)
          `,
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in'
        }}
      />
      
      {/* Animated light blue accent boxes */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        {[
          { left: '67.2px', top: '134.4px', color: '#bfdbfe', opacity: 0.4, delay: '0s' },
          { left: '235.2px', top: '67.2px', color: '#93c5fd', opacity: 0.35, delay: '0.2s' },
          { left: '134.4px', top: '268.8px', color: '#bfdbfe', opacity: 0.45, delay: '0.4s' },
          { left: '369.6px', top: '168px', color: '#93c5fd', opacity: 0.3, delay: '0.6s' },
          { left: '0px', top: '235.2px', color: '#bfdbfe', opacity: 0.4, delay: '0.8s' },
          { left: '302.4px', top: '33.6px', color: '#93c5fd', opacity: 0.35, delay: '1s' },
          { left: '168px', top: '201.6px', color: '#bfdbfe', opacity: 0.4, delay: '1.2s' },
          { left: '403.2px', top: '100.8px', color: '#93c5fd', opacity: 0.45, delay: '1.4s' },
          { left: '100.8px', top: '67.2px', color: '#bfdbfe', opacity: 0.3, delay: '1.6s' },
          { left: '268.8px', top: '235.2px', color: '#93c5fd', opacity: 0.35, delay: '1.8s' },
          { left: '33.6px', top: '168px', color: '#bfdbfe', opacity: 0.35, delay: '2s' },
          { left: '336px', top: '268.8px', color: '#93c5fd', opacity: 0.4, delay: '2.2s' },
          { left: '201.6px', top: '33.6px', color: '#bfdbfe', opacity: 0.3, delay: '2.4s' },
          { left: '470.4px', top: '201.6px', color: '#93c5fd', opacity: 0.45, delay: '2.6s' },
          { left: '67.2px', top: '302.4px', color: '#bfdbfe', opacity: 0.35, delay: '2.8s' },
          { left: '436.8px', top: '67.2px', color: '#93c5fd', opacity: 0.3, delay: '3s' },
          { left: '134.4px', top: '134.4px', color: '#bfdbfe', opacity: 0.4, delay: '3.2s' },
          { left: '369.6px', top: '302.4px', color: '#93c5fd', opacity: 0.35, delay: '3.4s' },
          { left: '268.8px', top: '168px', color: '#bfdbfe', opacity: 0.45, delay: '3.6s' },
          { left: '0px', top: '100.8px', color: '#93c5fd', opacity: 0.3, delay: '3.8s' },
          { left: '403.2px', top: '235.2px', color: '#bfdbfe', opacity: 0.35, delay: '4s' },
          { left: '168px', top: '67.2px', color: '#93c5fd', opacity: 0.4, delay: '4.2s' },
          { left: '302.4px', top: '201.6px', color: '#bfdbfe', opacity: 0.3, delay: '4.4s' },
          { left: '100.8px', top: '235.2px', color: '#93c5fd', opacity: 0.35, delay: '4.6s' },
          { left: '235.2px', top: '302.4px', color: '#bfdbfe', opacity: 0.45, delay: '4.8s' }
        ].map((box, index) => (
          <div 
            key={index}
            className="accent-box"
            style={{ 
              position: 'absolute', 
              left: box.left, 
              top: box.top, 
              width: '33.6px', 
              height: '33.6px', 
              backgroundColor: box.color, 
              opacity: box.opacity,
              animationDelay: box.delay
            }} 
          />
        ))}
      </div>
      
      {/* Main content container */}
      <div className="hero-container">
        <div className="hero-grid">
          {/* Left content */}
          <div className="hero-content">
            <div 
              className={`hero-badge ${isVisible ? 'animate-slide-up' : ''}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: '#eff6ff',
                color: '#2563eb',
                padding: '8px 16px',
                borderRadius: '9999px',
                fontSize: '14px',
                fontWeight: '500',
                border: '1px solid #dbeafe',
                width: 'fit-content',
                animationDelay: '0.2s'
              }}
            >
              <Users style={{ width: '16px', height: '16px' }} />
              Dołącz do 1000+ pacjentów
            </div>
            
            <div className={`${isVisible ? 'animate-slide-up' : ''}`} style={{ animationDelay: '0.4s' }}>
              <h1 className="hero-title">
                Operacja zaćmy trwa<br />
                minuty. Efekt zmienia<br />
                <span style={{ color: '#2563eb' }}>
                  resztę życia.
                </span>
              </h1>
            </div>
            
            <div className={`${isVisible ? 'animate-slide-up' : ''}`} style={{ animationDelay: '0.6s' }}>
              <h2 className="hero-doctor-name">
                dr hab. n. med. Janusz Skrzypecki
              </h2>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '24px'
              }}>
                <Award style={{ width: '20px', height: '20px', color: '#2563eb' }} />
                <span style={{ color: '#2563eb', fontWeight: '500' }}>Specjalista Chirurg Okulisty</span>
              </div>
            </div>
            
            <p className={`hero-description ${isVisible ? 'animate-slide-up' : ''}`} style={{ animationDelay: '0.8s' }}>
              Dołącz do ponad <span style={{ color: '#2563eb', fontWeight: '600' }}>1000 moich pacjentów</span>, którzy cieszą się lepszym widzeniem
              po operacji usunięcia zaćmy
            </p>
            
            <div className={`hero-buttons ${isVisible ? 'animate-slide-up' : ''}`} style={{ animationDelay: '1s' }}>
              <div className="hero-main-buttons">
                <button 
                  onClick={() => scrollToSection('#testimonials-booking')}
                  className="hero-primary-btn"
                >
                  Umów konsultację
                </button>
                
                <button 
                  onClick={() => scrollToSection('#about')}
                  className="hero-secondary-btn"
                >
                  Dowiedz się więcej
                </button>
              </div>
              
              <button 
                onClick={() => scrollToSection('#CataractTest')}
                className="hero-test-btn"
              >
                Zrób test na zaćmę
              </button>
            </div>
          </div>
          
          {/* Right content - Doctor photo */}
          <div className="hero-image">
            <div style={{ position: 'relative' }}>
              <div className={`doctor-image-container ${isVisible ? 'animate-slide-in-right' : ''}`} style={{ animationDelay: '0.4s' }}>
                <img 
                  src="/doc.png"
                  alt="Dr. Janusz Skrzypecki"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        /* Keyframe Animations */
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.4);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(37, 99, 235, 0);
          }
        }
        
        @keyframes floatAccent {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: var(--accent-opacity);
          }
          50% {
            transform: translateY(-4px) scale(1.05);
            opacity: calc(var(--accent-opacity) * 1.2);
          }
        }
        
        @keyframes gridSlide {
          from {
            transform: translateX(-20px);
            opacity: 0.3;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        /* Animation Classes */
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-in-right {
          animation: slideInRight 1s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in-scale {
          animation: fadeInScale 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .grid-background {
          animation: gridSlide 1.5s ease-out;
        }
        
        .accent-box {
          --accent-opacity: 0.4;
          animation: fadeInScale 0.8s ease-out forwards, floatAccent 4s ease-in-out infinite;
          opacity: 0;
        }
        
        /* Interactive Animations */
        .hero-primary-btn {
          background-color: #2563eb;
          color: white;
          padding: 16px 32px;
          border-radius: 8px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-size: 16px;
          position: relative;
          overflow: hidden;
          transform: translateY(0);
        }
        
        .hero-primary-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }
        
        .hero-primary-btn:hover {
          background-color: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
        }
        
        .hero-primary-btn:hover::before {
          left: 100%;
        }
        
        .hero-primary-btn:active {
          transform: translateY(0);
        }
        
        .hero-secondary-btn {
          border: 2px solid #d1d5db;
          color: #374151;
          padding: 16px 32px;
          border-radius: 8px;
          font-weight: 600;
          background-color: transparent;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-size: 16px;
          position: relative;
          overflow: hidden;
          transform: translateY(0);
        }
        
        .hero-secondary-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 100%;
          background-color: #2563eb;
          transition: width 0.3s ease;
          z-index: -1;
        }
        
        .hero-secondary-btn:hover {
          border-color: #2563eb;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.2);
        }
        
        .hero-secondary-btn:hover::before {
          width: 100%;
        }
        
        .hero-secondary-btn:active {
          transform: translateY(0);
        }
        
        .hero-test-btn {
          color: #2563eb;
          font-weight: 500;
          font-size: 18px;
          text-decoration: underline;
          background-color: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          padding: 0;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .hero-test-btn::after {
          content: '→';
          margin-left: 8px;
          transition: transform 0.3s ease;
        }
        
        .hero-test-btn:hover {
          color: #1d4ed8;
          transform: translateX(4px);
        }
        
        .hero-test-btn:hover::after {
          transform: translateX(4px);
        }
        
        .doctor-image-container {
          width: 580px;
          height: 680px;
          background-color: #e5e7eb;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        
        .doctor-image-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }
        
        .doctor-image-container:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        
        .doctor-image-container:hover::before {
          opacity: 1;
        }
        
        .hero-badge {
          transition: all 0.3s ease;
        }
        
        .hero-badge:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
        }
        
        /* Existing styles */
        .hero-container {
          width: 100%;
          padding: 48px 24px;
          position: relative;
          z-index: 10;
        }
        
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          max-width: 1800px;
          margin: 0 auto;
        }
        
        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 32px;
          padding-left: 80px;
        }
        
        .hero-image {
          display: flex;
          justify-content: flex-end;
          padding-right: 80px;
        }
        
        .hero-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          line-height: 1.1;
          margin-bottom: 24px;
        }
        
        .hero-doctor-name {
          font-size: 32px;
          color: #2563eb;
          font-weight: 600;
          margin-bottom: 16px;
        }
        
        .hero-description {
          font-size: 20px;
          color: #4b5563;
          line-height: 1.6;
          max-width: 512px;
        }
        
        .hero-buttons {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .hero-main-buttons {
          display: flex;
          gap: 16px;
        }
        
        /* Responsive Design - Maintain all existing media queries */
        @media (max-width: 1400px) {
          .hero-grid {
            max-width: 1200px;
          }
          
          .hero-content {
            padding-left: 40px;
          }
          
          .hero-image {
            padding-right: 40px;
          }
          
          .doctor-image-container {
            width: 480px;
            height: 580px;
          }
        }
        
        @media (max-width: 1200px) {
          .hero-grid {
            gap: 60px;
          }
          
          .hero-title {
            font-size: 48px;
          }
          
          .hero-doctor-name {
            font-size: 28px;
          }
          
          .doctor-image-container {
            width: 420px;
            height: 520px;
          }
        }
        
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 48px;
            text-align: center;
          }
          
          .hero-content {
            padding-left: 0;
            align-items: center;
            order: 2;
          }
          
          .hero-image {
            padding-right: 0;
            justify-content: center;
            order: 1;
          }
          
          .hero-title {
            font-size: 44px;
            text-align: center;
          }
          
          .hero-doctor-name {
            font-size: 26px;
            text-align: center;
          }
          
          .hero-description {
            text-align: center;
            max-width: 600px;
            font-size: 18px;
          }
          
          .doctor-image-container {
            width: 380px;
            height: 460px;
          }
          
          .hero-main-buttons {
            justify-content: center;
          }
          
          .hero-test-btn {
            text-align: center;
          }
        }
        
        @media (max-width: 768px) {
          .hero-container {
            padding: 20px 20px;
            padding-top: 60px;
          }
          
          .hero-grid {
            gap: 32px;
          }
          
          .hero-content {
            gap: 20px;
          }
          
          .hero-title {
            font-size: 38px;
            line-height: 1.2;
          }
          
          .hero-doctor-name {
            font-size: 24px;
          }
          
          .hero-description {
            font-size: 17px;
            max-width: 100%;
          }
          
          .hero-main-buttons {
            flex-direction: column;
            gap: 12px;
            width: 100%;
          }
          
          .hero-primary-btn,
          .hero-secondary-btn {
            width: 100%;
            padding: 14px 24px;
            font-size: 16px;
          }
          
          .hero-test-btn {
            font-size: 16px;
          }
          
          .doctor-image-container {
            width: 300px;
            height: 380px;
          }
          
          /* Reduce animation intensity on mobile */
          .accent-box {
            animation-duration: 6s;
          }
          
          .doctor-image-container:hover {
            transform: translateY(-4px) scale(1.01);
          }
        }
        
        @media (max-width: 640px) {
          .hero-container {
            padding: 16px 16px;
            padding-top: 55px;
          }
          
          .hero-title {
            font-size: 32px;
          }
          
          .hero-doctor-name {
            font-size: 22px;
          }
          
          .hero-description {
            font-size: 16px;
          }
          
          .doctor-image-container {
            width: 260px;
            height: 330px;
          }
        }
        
        @media (max-width: 480px) {
          .hero-container {
            padding: 12px 12px;
            padding-top: 50px;
          }
          
          .hero-grid {
            gap: 24px;
          }
          
          .hero-title {
            font-size: 28px;
            line-height: 1.3;
          }
          
          .hero-doctor-name {
            font-size: 20px;
          }
          
          .hero-description {
            font-size: 15px;
          }
          
          .hero-primary-btn,
          .hero-secondary-btn {
            padding: 12px 20px;
            font-size: 15px;
          }
          
          .hero-test-btn {
            font-size: 15px;
          }
          
          .doctor-image-container {
            width: 230px;
            height: 300px;
          }
          
          div[style*="display: inline-flex"] {
            font-size: 13px !important;
            padding: 6px 12px !important;
          }
        }
        
        @media (max-width: 360px) {
          .hero-container {
            padding: 8px 8px;
            padding-top: 45px;
          }
          
          .hero-title {
            font-size: 24px;
          }
          
          .hero-doctor-name {
            font-size: 18px;
          }
          
          .hero-description {
            font-size: 14px;
          }
          
          .doctor-image-container {
            width: 200px;
            height: 260px;
          }
          
          .hero-primary-btn,
          .hero-secondary-btn {
            padding: 10px 16px;
            font-size: 14px;
          }
        }
        
        /* Accessibility - Reduced motion for users who prefer it */
        @media (prefers-reduced-motion: reduce) {
          .animate-slide-up,
          .animate-slide-in-right,
          .animate-fade-in-scale,
          .grid-background,
          .accent-box {
            animation: none;
            opacity: 1;
            transform: none;
          }
          
          .hero-primary-btn:hover,
          .hero-secondary-btn:hover,
          .doctor-image-container:hover {
            transform: none;
          }
          
          .hero-test-btn:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;