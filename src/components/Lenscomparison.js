import React, { useState, useEffect, useRef } from 'react';
import { Star, ArrowRight } from 'lucide-react';

const LensComparison = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState([]);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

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
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setCardsVisible(prev => {
              if (!prev.includes(index)) {
                return [...prev, index];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    cardRefs.current.forEach(ref => {
      if (ref) cardObserver.observe(ref);
    });

    return () => {
      cardRefs.current.forEach(ref => {
        if (ref) cardObserver.unobserve(ref);
      });
    };
  }, []);

  const lensTypes = [
    {
      title: "Soczewka monofokalna",
      description: "Ta najdłużej stosowana konstrukcja, której celem jest uzyskanie możliwie najlepszej jakości widzenia w jednej, wybranej odległości. Przeważnie ustawia się ją tak, aby gwarantowała wyraźne widzenie na dal",
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200", 
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    },
    {
      title: "Soczewka monofokal plus (enhanced)",
      description: "Wygląda jak klasyczna soczewka jednoogniskowa, ale ma subtelnie zmodyfikowaną optykę. Dzięki temu oferuje większą głębię ostrości: dal + komfortowe widzenie „na długość ramion",
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200",
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    },
    {
      title: "Soczewka EDOF (Extended Depth-of-Field)",
      description: "Tworzy jeden wydłużony punkt ostrości, co daje ciągłe widzenie od dali do odległości tzw. wyciągniętej ręki. W praktyce większość pacjentów widzi wyraźnie drogę w czasie prowadzenia samochodu i czytając z ekran laptopa bez okularów.",
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200",
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    },
    {
      title: "Soczewka wieloogniskowa/pełna głębia ostrości",
      description: "Dzieli światło tak, by stworzyć kilka punktów ostrości (dal, odległość pośrednie, blizi). Celem jest maksymalna niezależność od okularów we wszystkich codziennych sytuacjach.",
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200",
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    }
  ];

  return (
    <section ref={sectionRef} className="lens-comparison-section">
      <div className="lens-comparison-container">
        {/* Header */}
        <div className={`lens-comparison-header ${isVisible ? 'animate-fade-in' : ''}`}>
          <div 
            className={`lens-comparison-badge ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.2s' }}
          >
            <Star style={{ width: '16px', height: '16px' }} />
            Soczewki
          </div>
          
          <h2 
            className={`lens-comparison-title ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.4s' }}
          >
            Soczewka, która <span style={{ color: '#2563eb' }}>zmienia wszystko</span>
          </h2>
          
          <p 
            className={`lens-comparison-description ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.6s' }}
          >
            Wybór soczewki wewnątrzgałkowej to kluczowy moment przed operacją zaćmy. To decyzja, którą lekarz powinien podjąć wspólnie z pacjentem po dogłębnej analizie i zrozumieniu indywidualnych potrzeb pacjenta Łączę wiedzę z optyki oka, doświadczenie chirurgiczne oraz aktualne dane naukowe, aby zaproponować rozwiązanie, które zapewni nie tylko najlepszy komfort widzenia, ale także najwyższą jakość życia po operacji.
          </p>
        </div>

        {/* Lens Cards Grid */}
        <div className="lens-cards-grid">
          {lensTypes.map((lens, index) => (
            <div 
              key={index} 
              className={`lens-card ${cardsVisible.includes(index) ? 'animate-card-reveal' : ''}`}
              ref={el => cardRefs.current[index] = el}
              data-index={index}
              style={{ animationDelay: `${0.8 + index * 0.2}s` }}
            >
              {/* Title and arrow */}
              <div className="lens-card-header">
                <h3 className="lens-card-title">
                  {lens.title}
                </h3>
                <ArrowRight className="lens-card-arrow" />
              </div>
              
              {/* Description */}
              <p className="lens-card-description">
                {lens.description}
              </p>
              
              {/* Vision examples */}
              <div className="vision-examples">
                <div className="vision-example" style={{ animationDelay: `${1 + index * 0.2 + 0.1}s` }}>
                  <div className="vision-label">
                    Dal
                  </div>
                  <div className="vision-image">
                    <img
                      src={lens.images.distance}
                      alt="Dal"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                </div>
                
                <div className="vision-example" style={{ animationDelay: `${1 + index * 0.2 + 0.2}s` }}>
                  <div className="vision-label">
                    Odległość pośrednia
                  </div>
                  <div className="vision-image">
                    <img
                      src={lens.images.intermediate}
                      alt="Odległość pośrednia"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                </div>
                
                <div className="vision-example" style={{ animationDelay: `${1 + index * 0.2 + 0.3}s` }}>
                  <div className="vision-label">
                    Bliz
                  </div>
                  <div className="vision-image">
                    <img
                      src={lens.images.near}
                      alt="Bliz"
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
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes cardReveal {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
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
        
        @keyframes arrowFloat {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(4px);
          }
        }
        
        @keyframes visionImageReveal {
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
            box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.3);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(37, 99, 235, 0);
          }
        }
        
        /* Animation Classes */
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-card-reveal {
          animation: cardReveal 0.8s ease-out forwards;
          opacity: 0;
        }
        
        /* Enhanced Styles */
        .lens-comparison-section {
          background-color: #ffffff;
          padding: 48px 24px;
          position: relative;
          overflow: hidden;
        }
        
        .lens-comparison-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.02) 0%, transparent 50%);
          z-index: 1;
        }

        .lens-comparison-container {
          max-width: 1800px;
          margin: 0 auto;
          width: 100%;
          position: relative;
          z-index: 2;
        }

        .lens-comparison-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .lens-comparison-badge {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background-color: #eff6ff;
          color: #2563eb;
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 32px;
          border: 1px solid #dbeafe;
          width: fit-content;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .lens-comparison-badge::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          transition: left 0.6s;
        }
        
        .lens-comparison-badge:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
        }
        
        .lens-comparison-badge:hover::before {
          left: 100%;
        }

        .lens-comparison-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 24px;
          line-height: 1.1;
          background: linear-gradient(135deg, #111827 0%, #374151 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .lens-comparison-description {
          font-size: 20px;
          color: #4b5563;
          max-width: 900px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .lens-cards-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .lens-card {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          border: 1px solid #dbeafe;
          border-radius: 16px;
          padding: 32px;
          position: relative;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          overflow: hidden;
          cursor: pointer;
        }
        
        .lens-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.05), transparent);
          transition: left 0.8s ease;
        }

        .lens-card:hover {
          border-color: #2563eb;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          transform: translateY(-8px) scale(1.02);
        }
        
        .lens-card:hover::before {
          left: 100%;
        }

        .lens-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .lens-card-title {
          font-size: 24px;
          font-weight: 600;
          color: #111827;
          margin: 0;
          flex: 1;
          line-height: 1.2;
          transition: color 0.3s ease;
        }
        
        .lens-card:hover .lens-card-title {
          color: #2563eb;
        }

        .lens-card-arrow {
          width: 20px;
          height: 20px;
          color: #6b7280;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }
        
        .lens-card:hover .lens-card-arrow {
          color: #2563eb;
          animation: arrowFloat 1s ease-in-out infinite;
        }

        .lens-card-description {
          font-size: 16px;
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 32px;
          transition: color 0.3s ease;
        }
        
        .lens-card:hover .lens-card-description {
          color: #374151;
        }

        .vision-examples {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 16px;
        }

        .vision-example {
          width: 100%;
          transition: all 0.3s ease;
        }
        
        .lens-card:hover .vision-example {
          transform: translateY(-2px);
        }

        .vision-label {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 12px;
          transition: color 0.3s ease;
        }
        
        .lens-card:hover .vision-label {
          color: #2563eb;
        }

        .vision-image {
          width: 100%;
          height: 80px;
          border-radius: 8px;
          overflow: hidden;
          background-color: #e5e7eb;
          box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.06);
          transition: all 0.4s ease;
          position: relative;
        }
        
        .vision-image::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 2;
        }
        
        .lens-card:hover .vision-image {
          box-shadow: 0 8px 25px -8px rgba(0, 0, 0, 0.25);
          transform: scale(1.05);
        }
        
        .lens-card:hover .vision-image::before {
          opacity: 1;
        }
        
        .vision-image img {
          transition: transform 0.4s ease;
        }
        
        .lens-card:hover .vision-image img {
          transform: scale(1.1);
        }
        
        /* Staggered animation for vision examples */
        .animate-card-reveal .vision-example:nth-child(1) {
          animation: visionImageReveal 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-card-reveal .vision-example:nth-child(2) {
          animation: visionImageReveal 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-card-reveal .vision-example:nth-child(3) {
          animation: visionImageReveal 0.6s ease-out forwards;
          opacity: 0;
        }

        /* Responsive Design */
        @media (max-width: 1400px) {
          .lens-comparison-container {
            max-width: 1200px;
            padding: 0 40px;
          }

          .lens-comparison-title {
            font-size: 48px;
          }

          .lens-card-title {
            font-size: 22px;
          }
        }

        @media (max-width: 1200px) {
          .lens-comparison-title {
            font-size: 44px;
          }

          .lens-comparison-description {
            font-size: 18px;
          }

          .lens-card-title {
            font-size: 20px;
          }

          .lens-card-description {
            font-size: 15px;
          }
        }

        @media (max-width: 1024px) {
          .lens-comparison-section {
            padding: 32px 20px;
          }

          .lens-comparison-header {
            margin-bottom: 48px;
          }

          .lens-comparison-title {
            font-size: 38px;
            line-height: 1.2;
          }

          .lens-comparison-description {
            font-size: 17px;
          }

          .lens-cards-grid {
            gap: 32px;
          }

          .lens-card {
            padding: 28px;
          }

          .lens-card-title {
            font-size: 18px;
          }

          .lens-card-description {
            font-size: 14px;
          }

          .vision-examples {
            gap: 12px;
          }

          .vision-image {
            height: 70px;
          }
          
          /* Reduce animation intensity on tablets */
          .lens-card:hover {
            transform: translateY(-4px) scale(1.01);
          }
        }

        @media (max-width: 768px) {
          .lens-comparison-section {
            padding: 24px 16px;
          }

          .lens-comparison-header {
            margin-bottom: 40px;
          }

          .lens-comparison-title {
            font-size: 32px;
          }

          .lens-comparison-description {
            font-size: 16px;
          }

          .lens-cards-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .lens-card {
            padding: 24px;
          }

          .lens-card-title {
            font-size: 16px;
          }

          .lens-card-description {
            font-size: 13px;
            margin-bottom: 24px;
          }

          .vision-examples {
            gap: 10px;
          }

          .vision-label {
            font-size: 12px;
            margin-bottom: 8px;
          }

          .vision-image {
            height: 60px;
          }
        }

        @media (max-width: 640px) {
          .lens-comparison-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .lens-comparison-description {
            font-size: 15px;
          }

          .lens-card {
            padding: 20px;
          }

          .lens-card-header {
            margin-bottom: 16px;
          }

          .lens-card-title {
            font-size: 15px;
          }

          .lens-card-description {
            font-size: 12px;
            margin-bottom: 20px;
          }

          .vision-image {
            height: 50px;
          }
        }

        @media (max-width: 480px) {
          .lens-comparison-section {
            padding: 20px 12px;
          }

          .lens-comparison-header {
            margin-bottom: 32px;
          }

          .lens-comparison-title {
            font-size: 24px;
          }

          .lens-comparison-description {
            font-size: 14px;
          }

          .lens-comparison-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .lens-cards-grid {
            gap: 20px;
          }

          .lens-card {
            padding: 16px;
          }

          .lens-card-header {
            margin-bottom: 12px;
          }

          .lens-card-title {
            font-size: 14px;
          }

          .lens-card-description {
            font-size: 11px;
            margin-bottom: 16px;
          }

          .vision-examples {
            gap: 8px;
          }

          .vision-label {
            font-size: 10px;
            margin-bottom: 6px;
          }

          .vision-image {
            height: 40px;
            border-radius: 6px;
          }

          .lens-card-arrow {
            width: 16px;
            height: 16px;
          }
        }

        @media (max-width: 360px) {
          .lens-comparison-section {
            padding: 16px 8px;
          }

          .lens-comparison-title {
            font-size: 20px;
          }

          .lens-comparison-description {
            font-size: 13px;
          }

          .lens-card {
            padding: 12px;
          }

          .lens-card-title {
            font-size: 13px;
          }

          .lens-card-description {
            font-size: 10px;
            margin-bottom: 12px;
          }

          .vision-image {
            height: 35px;
          }
        }
        
        /* Accessibility - Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .animate-slide-up,
          .animate-fade-in,
          .animate-card-reveal {
            animation: none;
            opacity: 1;
            transform: none;
          }
          
          .lens-card:hover,
          .vision-image:hover {
            transform: none;
          }
          
          .lens-card-arrow {
            animation: none !important;
          }
          
          .vision-example {
            animation: none !important;
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default LensComparison;