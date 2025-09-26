import React, { useState, useEffect, useRef } from 'react';

const ClinicPartnership = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [featuresVisible, setFeaturesVisible] = useState([]);
  const sectionRef = useRef(null);
  const featureRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const featureObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setFeaturesVisible(prev => {
              if (!prev.includes(index)) {
                return [...prev, index];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    featureRefs.current.forEach(ref => {
      if (ref) featureObserver.observe(ref);
    });

    return () => {
      featureRefs.current.forEach(ref => {
        if (ref) featureObserver.unobserve(ref);
      });
    };
  }, []);

  const features = [
    "wieloletnie doświadczenie w operacjach zaćmy",
    "najnowocześniejsze urządzenia i technologie",
    "doświadczony zespół anestezjologów, instrumentariuszek oraz pielęgniarek",
    "możliwość operacji na NFZ lub prywatnie"
  ];

  return (
    <section ref={sectionRef} className="clinic-section">
      {/* Network background - positioned on the right */}
      <div className="background-graphic">
        <svg
          viewBox="0 0 1200 700"
          className={`network-svg ${isVisible ? 'animate-network' : ''}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bgfade" r="75%">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="100%" stopColor="white" />
            </radialGradient>
          </defs>
          <circle cx="350" cy="350" r="350" fill="url(#bgfade)" />
          <g stroke="#bfdbfe" strokeWidth="1.5" opacity="0.8" className="network-lines">
            <circle cx="350" cy="350" r="300" fill="none" />
            <circle cx="350" cy="350" r="220" fill="none" />
            <circle cx="350" cy="350" r="140" fill="none" />
            <path d="M50 350 L650 350" />
            <path d="M350 50 L350 650" />
            <path d="M120 170 L580 530" />
            <path d="M120 530 L580 170" />
          </g>
          <g fill="#93c5fd" className="network-nodes">
            <circle cx="350" cy="50" r="6" />
            <circle cx="350" cy="650" r="6" />
            <circle cx="50" cy="350" r="6" />
            <circle cx="650" cy="350" r="6" />
            <circle cx="120" cy="170" r="4" />
            <circle cx="580" cy="530" r="4" />
            <circle cx="120" cy="530" r="4" />
            <circle cx="580" cy="170" r="4" />
          </g>
        </svg>
      </div>

      <div className="clinic-container">
        {/* Hospital logos */}
        <div className={`hospital-logos ${isVisible ? 'animate-logos' : ''}`}>
          <img
            src="/use2.png"
            alt="SZPITAL Mediq"
            className="hospital-logo"
            style={{ animationDelay: '0.2s' }}
            onError={(e) => {
              e.target.src = "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=200";
            }}
          />
          <img
            src="/use3.png"
            alt="SZPITAL IBIS SENSOR CLINIC"
            className="hospital-logo"
            style={{ animationDelay: '0.4s' }}
            onError={(e) => {
              e.target.src = "https://images.pexels.com/photos/8376293/pexels-photo-8376293.jpeg?auto=compress&cs=tinysrgb&w=200";
            }}
          />
        </div>

        {/* Main heading */}
        <h1 
          className={`clinic-title ${isVisible ? 'animate-slide-up' : ''}`}
          style={{ animationDelay: '0.6s' }}
        >
          Kliniki z którymi <span style={{ color: '#2563eb' }}>współpracuję</span>
        </h1>

        {/* Description paragraph */}
        <p 
          className={`clinic-description ${isVisible ? 'animate-slide-up' : ''}`}
          style={{ animationDelay: '0.8s' }}
        >
          Operuję w dwóch renomowanych ośrodkach: Klinice Mediq w Legionowie oraz Klinice Sensor w Warszawie. 
          Obie placówki mają wieloletnie doświadczenie we współpracy z chirurgami zaćmy, doświadczone zespoły 
          anestezjologiczne oraz nowoczesny sprzęt mikrochirurgiczny, co zapewnia bezpieczeństwo i przewidywalny 
          efekt pooperacyjny.
        </p>

        {/* Feature list with rounded pills */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-item ${featuresVisible.includes(index) ? 'animate-feature-reveal' : ''}`}
              ref={el => featureRefs.current[index] = el}
              data-index={index}
              style={{ animationDelay: `${1 + index * 0.15}s` }}
            >
              <div className="feature-icon">
                <div className="checkmark-circle">
                  <svg
                    className="checkmark"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <span className="feature-text">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* Enhanced Keyframe Animations */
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
        
        @keyframes logoReveal {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes featureReveal {
          from {
            opacity: 0;
            transform: translateX(-30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        
        @keyframes networkDraw {
          from {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dasharray: 1000;
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes nodePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
          }
        }
        
        @keyframes checkmarkDraw {
          from {
            stroke-dasharray: 20;
            stroke-dashoffset: 20;
          }
          to {
            stroke-dasharray: 20;
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes shimmerEffect {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        
        @keyframes floatAnimation {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        
        /* Animation Classes */
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-logos .hospital-logo {
          animation: logoReveal 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-feature-reveal {
          animation: featureReveal 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-network .network-lines path,
        .animate-network .network-lines circle {
          animation: networkDraw 2s ease-out forwards 0.5s;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
        }
        
        .animate-network .network-nodes circle {
          animation: nodePulse 2s ease-in-out infinite;
          animation-delay: 1.5s;
        }
        
        /* Enhanced Styles */
        .clinic-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%);
          padding: 48px 24px;
        }
        
        .clinic-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.02) 0%, transparent 50%);
          z-index: 1;
        }

        .background-graphic {
          pointer-events: none;
          position: absolute;
          inset: 0;
          z-index: 2;
        }

        .network-svg {
          position: absolute;
          right: -180px;
          top: -40px;
          height: 760px;
          width: 760px;
          opacity: 0.4;
          transition: opacity 0.3s ease;
        }

        .clinic-container {
          margin: 0 auto;
          max-width: 1800px;
          padding: 0;
          position: relative;
          z-index: 10;
        }

        .hospital-logos {
          display: flex;
          align-items: center;
          gap: 32px;
          margin-bottom: 80px;
        }

        .hospital-logo {
          height: 80px;
          width: auto;
          border-radius: 16px;
          background-color: white;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #dbeafe;
          padding: 12px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .hospital-logo::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.1), transparent);
          transition: left 0.6s ease;
        }
        
        .hospital-logo:hover {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border-color: #2563eb;
        }
        
        .hospital-logo:hover::before {
          left: 100%;
        }

        .clinic-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 32px;
          max-width: 800px;
          line-height: 1.1;
          background: linear-gradient(135deg, #111827 0%, #374151 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .clinic-description {
          font-size: 20px;
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 60px;
          max-width: 1000px;
          position: relative;
        }
        
        .clinic-description::before {
          content: '';
          position: absolute;
          left: -8px;
          top: 0;
          bottom: 0;
          width: 4px;
          background: linear-gradient(180deg, #2563eb 0%, #1d4ed8 100%);
          border-radius: 2px;
          opacity: 0.3;
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          max-width: 1200px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 16px;
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          border-radius: 9999px;
          border: 1px solid #dbeafe;
          padding: 16px 24px;
          box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }
        
        .feature-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.05), transparent);
          transition: left 0.8s ease;
        }

        .feature-item:hover {
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border-color: #2563eb;
          transform: translateY(-2px) scale(1.02);
        }
        
        .feature-item:hover::before {
          left: 100%;
        }
        
        .feature-item:hover .checkmark-circle {
          animation: floatAnimation 2s ease-in-out infinite;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }
        
        .feature-item:hover .feature-text {
          color: #2563eb;
        }

        .feature-icon {
          flex-shrink: 0;
        }

        .checkmark-circle {
          width: 32px;
          height: 32px;
          background-color: #2563eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .checkmark-circle::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          z-index: -1;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .feature-item:hover .checkmark-circle::before {
          opacity: 0.3;
        }

        .checkmark {
          width: 20px;
          height: 20px;
          color: white;
          transition: all 0.3s ease;
        }
        
        .animate-feature-reveal .checkmark {
          animation: checkmarkDraw 0.8s ease-out forwards 0.3s;
          stroke-dasharray: 20;
          stroke-dashoffset: 20;
        }

        .feature-text {
          color: #374151;
          font-size: 18px;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        /* Partnership trust indicators */
        .hospital-logos::after {
          content: '';
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%);
          border-radius: 2px;
          opacity: 0.5;
        }

        /* Responsive Design */
        @media (max-width: 1400px) {
          .clinic-container {
            max-width: 1200px;
            padding: 0 40px;
          }

          .clinic-title {
            font-size: 48px;
          }

          .hospital-logos {
            margin-bottom: 60px;
          }
        }

        @media (max-width: 1200px) {
          .clinic-title {
            font-size: 44px;
          }

          .clinic-description {
            font-size: 18px;
          }

          .feature-text {
            font-size: 17px;
          }
        }

        @media (max-width: 1024px) {
          .clinic-section {
            padding: 32px 20px;
          }

          .hospital-logos {
            margin-bottom: 48px;
            justify-content: center;
          }

          .clinic-title {
            font-size: 38px;
            line-height: 1.2;
            text-align: center;
          }

          .clinic-description {
            font-size: 17px;
            text-align: center;
            margin-bottom: 48px;
          }

          .features-grid {
            grid-template-columns: 1fr;
            gap: 20px;
            max-width: 800px;
            margin: 0 auto;
          }

          .feature-text {
            font-size: 16px;
          }
          
          /* Reduce animation intensity on tablets */
          .hospital-logo:hover {
            transform: translateY(-2px) scale(1.02);
          }
          
          .feature-item:hover {
            transform: translateY(-1px) scale(1.01);
          }
        }

        @media (max-width: 768px) {
          .clinic-section {
            padding: 24px 16px;
          }

          .hospital-logos {
            gap: 24px;
            margin-bottom: 40px;
          }

          .hospital-logo {
            height: 60px;
            padding: 8px;
          }

          .clinic-title {
            font-size: 32px;
          }

          .clinic-description {
            font-size: 16px;
            margin-bottom: 40px;
          }

          .feature-item {
            padding: 12px 20px;
            gap: 12px;
          }

          .checkmark-circle {
            width: 28px;
            height: 28px;
          }

          .checkmark {
            width: 16px;
            height: 16px;
          }

          .feature-text {
            font-size: 15px;
          }

          .network-svg {
            right: -200px;
            height: 600px;
            width: 600px;
          }
        }

        @media (max-width: 640px) {
          .clinic-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .clinic-description {
            font-size: 15px;
          }

          .hospital-logos {
            flex-direction: column;
            gap: 16px;
          }

          .feature-text {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .clinic-section {
            padding: 20px 12px;
          }

          .hospital-logos {
            margin-bottom: 32px;
          }

          .hospital-logo {
            height: 50px;
            padding: 6px;
          }

          .clinic-title {
            font-size: 24px;
          }

          .clinic-description {
            font-size: 14px;
            margin-bottom: 32px;
          }

          .features-grid {
            gap: 16px;
          }

          .feature-item {
            padding: 10px 16px;
            gap: 10px;
          }

          .checkmark-circle {
            width: 24px;
            height: 24px;
          }

          .checkmark {
            width: 14px;
            height: 14px;
          }

          .feature-text {
            font-size: 13px;
          }

          .network-svg {
            right: -250px;
            height: 500px;
            width: 500px;
          }
        }

        @media (max-width: 360px) {
          .clinic-section {
            padding: 16px 8px;
          }

          .clinic-title {
            font-size: 20px;
          }

          .clinic-description {
            font-size: 13px;
          }

          .hospital-logo {
            height: 40px;
          }

          .feature-item {
            padding: 8px 12px;
          }

          .feature-text {
            font-size: 12px;
          }
        }
        
        /* Accessibility - Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .animate-slide-up,
          .animate-logos .hospital-logo,
          .animate-feature-reveal {
            animation: none;
            opacity: 1;
            transform: none;
          }
          
          .animate-network .network-lines path,
          .animate-network .network-lines circle,
          .animate-network .network-nodes circle {
            animation: none;
            stroke-dasharray: none;
            stroke-dashoffset: 0;
          }
          
          .hospital-logo:hover,
          .feature-item:hover {
            transform: none;
          }
          
          .checkmark-circle {
            animation: none !important;
          }
          
          .checkmark {
            stroke-dasharray: none;
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default ClinicPartnership;