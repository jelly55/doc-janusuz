import React, { useState, useEffect, useRef } from 'react';
import { User, GraduationCap, Award, Tv, Flame } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timelineVisible, setTimelineVisible] = useState([]);
  const sectionRef = useRef(null);
  const timelineRefs = useRef([]);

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
    const timelineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setTimelineVisible(prev => {
              if (!prev.includes(index)) {
                return [...prev, index];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    timelineRefs.current.forEach(ref => {
      if (ref) timelineObserver.observe(ref);
    });

    return () => {
      timelineRefs.current.forEach(ref => {
        if (ref) timelineObserver.unobserve(ref);
      });
    };
  }, []);

  const timelineItems = [
    {
      number: "1",
      title: "O mnie",
      icon: User,
      content: "W mojej praktyce chirurgicznej zajmuję się chirurgią zaćmy Nowoczesna chirurgia zaćmy to dziś znacznie więcej niż sam zabieg usunięcia zmętniałej soczewki — to złożony proces, który wymaga wiedzy z zakresu optyki oka, pełnej znajomości dostępnych soczewek wewnątrzgałkowych oraz doświadczenia w kwalifikacji pacjentów do odpowiedniego rozwiązania. • Precyzyjne obliczenie mocy soczewki, przewidywanie pooperacyjnej wady wzroku i dobór soczewek do indywidualnych potrzeb pacjenta to kluczowe elementy, które decydują o jakości widzenia po operacji. • Sukces operacji zaćmy to nie tylko perfekcyjnie przeprowadzony zabieg, ale także dokładne planowanie przedoperacyjne, w którym nie ma miejsca na kompromisy.",
      images: [
        "/doc1.png",
        "/doc2.png"
      ]
    },
    {
      number: "2", 
      title: "Edukacja",
      icon: GraduationCap,
      content: "Na każdym etapie mojej edukacji i rozwoju zawodowego kierowałem się zasadą, że w medycynie — zwłaszcza w chirurgii — nie ma miejsca na kompromisy. • Swoją wiedzę i umiejętności rozwijałem nie tylko w Polsce, ale także w USA (Columbia University), w Wielkiej Brytanii (Manchester Royal Eye Hospital) a także w Niemczech (Uniwersytet w Heidelbergu). • Studia na Warszawskim Uniwersytecie Medycznym ukończyłem z wyróżnieniem, osiągając średnią ocen 4,93/5. Egzamin specjalizacyjny z okulistyki zdałem z najlepszym wynikiem w kraju. • Już wcześniej dążyłem do najwyższych standardów – Liceum im. Stefana Batorego w Warszawie ukończyłem jako najlepszy absolwent swojego rocznika.",
      images: [
        "/doc3.png",
        "/doc4.png"
      ]
    },
    {
      number: "3",
      title: "Nauka", 
      icon: Award,
      content: "W swojej pracy nie tylko kieruję się najwyższymi standardami – aktywnie uczestniczę w ich kształtowaniu. • Prowadzę szkolenia dla lekarzy okulistów z zakresu planowania przedoperacyjnego w chirurgii zaćmy, ze szczególnym uwzględnieniem doboru soczewek wewnątrzgałkowych. • Współpracuję również z zespołami badawczymi z USA, koncentrując się na zwiększeniu precyzji w ocenie i doborze mocy soczewek przed operacją usunięcia zaćmy. • W 2021 roku uzyskałem stopień doktora habilitowanego nauk medycznych, będąc wówczas najmłodszym specjalistą okulistyki w Polsce z tym tytułem.",
      images: [
        "/doc5.png",
        "/doc6.png"
      ]
    },
    {
      number: "4",
      title: "Popularyzacja wiedzy",
      icon: Tv,
      content: "Jestem regularnie zapraszany do Programów telewizyjnych oraz audycji internetowych, gdzie dzielę się wiedzą z zakresu okulistyki.",
      images: [
        "/doc7.png",
        "/doc8.png"
      ]
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="about-container">
        {/* Header Section */}
        <div className={`about-header ${isVisible ? 'animate-fade-in' : ''}`}>
          <div 
            className={`about-badge ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.2s' }}
          >
            <Flame style={{ width: '16px', height: '16px' }} />
            doświadczenie
          </div>
          
          <h2 
            className={`about-title ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.4s' }}
          >
            Dr hab. n. med. <span style={{ color: '#2563eb' }}>Janusz Skrzypecki</span>
          </h2>
          
          <p 
            className={`about-description ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.6s' }}
          >
            Najlepsze wyniki osiąga się tam, gdzie codzienna praca z pacjentem spotyka się z aktualną wiedzą naukową
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline-container">
          {/* Animated vertical line */}
          <div className={`timeline-line ${isVisible ? 'animate-timeline-draw' : ''}`} />

          {timelineItems.map((item, index) => (
            <div 
              key={index} 
              className={`timeline-item ${timelineVisible.includes(index) ? 'animate-timeline-item' : ''}`}
              ref={el => timelineRefs.current[index] = el}
              data-index={index}
              style={{ animationDelay: `${0.2 * index}s` }}
            >
              {/* Animated number circle */}
              <div className={`timeline-number ${timelineVisible.includes(index) ? 'animate-number-pulse' : ''}`}>
                {item.number}
              </div>

              {/* Content */}
              <div className="timeline-content">
                <div className={`timeline-header ${timelineVisible.includes(index) ? 'animate-slide-in-right' : ''}`} style={{ animationDelay: `${0.3 + 0.2 * index}s` }}>
                  <div className="timeline-icon">
                    <item.icon style={{ width: '100%', height: '100%' }} />
                  </div>
                  <h3 className="timeline-title">
                    {item.title}
                  </h3>
                </div>

                <div className={`timeline-text ${timelineVisible.includes(index) ? 'animate-fade-in' : ''}`} style={{ animationDelay: `${0.5 + 0.2 * index}s` }}>
                  {item.content.split('•').map((paragraph, pIndex) => (
                    <div key={pIndex} className="timeline-paragraph">
                      {pIndex === 0 ? (
                        paragraph.trim()
                      ) : (
                        <div className="timeline-bullet-point">
                          <span className="timeline-bullet">•</span>
                          <span>{paragraph.trim()}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Animated Images */}
                <div className={`timeline-images ${timelineVisible.includes(index) ? 'animate-images-reveal' : ''}`} style={{ animationDelay: `${0.7 + 0.2 * index}s` }}>
                  {item.images.map((image, imgIndex) => (
                    <div 
                      key={imgIndex} 
                      className="timeline-image"
                      style={{ animationDelay: `${0.8 + 0.2 * index + 0.1 * imgIndex}s` }}
                    >
                      <img
                        src={image}
                        alt={`${item.title} ${imgIndex + 1}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'top center'
                        }}
                        onError={(e) => {
                          const fallbacks = [
                            "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=300",
                            "https://images.pexels.com/photos/8376293/pexels-photo-8376293.jpeg?auto=compress&cs=tinysrgb&w=300",
                            "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=300",
                            "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300",
                            "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=300",
                            "https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=300",
                            "https://images.pexels.com/photos/7078622/pexels-photo-7078622.jpeg?auto=compress&cs=tinysrgb&w=300",
                            "https://images.pexels.com/photos/7964483/pexels-photo-7964483.jpeg?auto=compress&cs=tinysrgb&w=300"
                          ];
                          const fallbackIndex = index * 2 + imgIndex;
                          e.target.src = fallbacks[fallbackIndex] || fallbacks[0];
                        }}
                      />
                    </div>
                  ))}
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
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes timelineDraw {
          from {
            height: 0;
          }
          to {
            height: 100%;
          }
        }
        
        @keyframes timelineItem {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes numberPulse {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes imagesReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes iconBounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-4px);
          }
          60% {
            transform: translateY(-2px);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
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
        
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-timeline-draw {
          animation: timelineDraw 2s ease-out forwards 0.8s;
          height: 0;
        }
        
        .animate-timeline-item {
          animation: timelineItem 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-number-pulse {
          animation: numberPulse 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-images-reveal {
          animation: imagesReveal 0.8s ease-out forwards;
          opacity: 0;
        }
        
        /* Enhanced Styles */
        .about-section {
          padding: 48px 24px;
          background-color: #ffffff;
          position: relative;
          overflow: hidden;
        }
        
        .about-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.02) 0%, transparent 50%);
          z-index: 1;
        }

        .about-container {
          max-width: 1800px;
          margin: 0 auto;
          width: 100%;
          position: relative;
          z-index: 2;
        }

        .about-header {
          text-align: left;
          margin-bottom: 80px;
        }

        .about-badge {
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
        
        .about-badge::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          transition: left 0.6s;
        }
        
        .about-badge:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
        }
        
        .about-badge:hover::before {
          left: 100%;
        }

        .about-title {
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

        .about-description {
          font-size: 20px;
          color: #4b5563;
          line-height: 1.6;
          max-width: 800px;
          margin: 0;
          position: relative;
        }
        
        .about-description::before {
          content: '"';
          position: absolute;
          left: -20px;
          top: -10px;
          font-size: 40px;
          color: #2563eb;
          font-weight: bold;
          opacity: 0.3;
        }
        
        .about-description::after {
          content: '"';
          position: absolute;
          right: -15px;
          bottom: -20px;
          font-size: 40px;
          color: #2563eb;
          font-weight: bold;
          opacity: 0.3;
        }

        .timeline-container {
          position: relative;
          padding-left: 240px;
        }

        .timeline-line {
          position: absolute;
          left: 20px;
          top: 0;
          width: 3px;
          background: linear-gradient(180deg, #2563eb 0%, #1d4ed8 100%);
          border-radius: 2px;
          box-shadow: 0 0 10px rgba(37, 99, 235, 0.3);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 80px;
          transition: all 0.3s ease;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }
        
        .timeline-item:hover {
          transform: translateX(8px);
        }

        .timeline-number {
          position: absolute;
          left: -238px;
          top: 20px;
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          font-weight: bold;
          border: 4px solid white;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          z-index: 10;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .timeline-number::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          z-index: -1;
          animation: pulse 2s infinite;
        }

        .timeline-content {
          width: 100%;
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          border: 1px solid #e5e7eb;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .timeline-content::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.03), transparent);
          transition: left 0.8s ease;
        }
        
        .timeline-item:hover .timeline-content {
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border-color: #2563eb;
        }
        
        .timeline-item:hover .timeline-content::before {
          left: 100%;
        }

        .timeline-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 24px;
        }

        .timeline-icon {
          width: 24px;
          height: 24px;
          color: #2563eb;
          flex-shrink: 0;
          margin-top: 4px;
          transition: all 0.3s ease;
        }
        
        .timeline-item:hover .timeline-icon {
          animation: iconBounce 0.6s ease-in-out;
          color: #1d4ed8;
        }

        .timeline-title {
          font-size: 32px;
          font-weight: 600;
          color: #2563eb;
          margin: 0;
          line-height: 1.2;
          transition: color 0.3s ease;
        }
        
        .timeline-item:hover .timeline-title {
          color: #1d4ed8;
        }

        .timeline-text {
          font-size: 18px;
          color: #374151;
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .timeline-paragraph {
          margin-bottom: 16px;
        }

        .timeline-paragraph:first-child {
          margin-bottom: 16px;
        }

        .timeline-bullet-point {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
          padding-left: 8px;
          transition: all 0.3s ease;
        }
        
        .timeline-bullet-point:hover {
          transform: translateX(4px);
          background-color: rgba(37, 99, 235, 0.05);
          border-radius: 8px;
          padding: 8px;
          margin-left: -8px;
        }

        .timeline-bullet {
          color: #2563eb;
          font-weight: bold;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .timeline-images {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .timeline-image {
          border-radius: 16px;
          overflow: hidden;
          background-color: #e5e7eb;
          height: 500px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        
        .timeline-image::before {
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
        
        .timeline-image:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        
        .timeline-image:hover::before {
          opacity: 1;
        }
        
        .timeline-image img {
          transition: transform 0.4s ease;
        }
        
        .timeline-image:hover img {
          transform: scale(1.05);
        }

        /* Responsive Design */
        @media (max-width: 1400px) {
          .about-container {
            max-width: 1200px;
            padding: 0 40px;
          }

          .timeline-container {
            padding-left: 200px;
          }

          .timeline-number {
            left: -198px;
          }

          .about-title {
            font-size: 48px;
          }

          .timeline-title {
            font-size: 28px;
          }
        }

        @media (max-width: 1200px) {
          .about-title {
            font-size: 44px;
          }

          .about-description {
            font-size: 18px;
          }

          .timeline-title {
            font-size: 26px;
          }

          .timeline-text {
            font-size: 17px;
          }
        }

        @media (max-width: 1024px) {
          .about-section {
            padding: 32px 20px;
          }

          .about-header {
            margin-bottom: 48px;
            text-align: center;
          }

          .about-title {
            font-size: 38px;
            line-height: 1.2;
            text-align: center;
          }

          .about-description {
            font-size: 17px;
            text-align: center;
            max-width: 600px;
            margin: 0 auto;
          }

          .timeline-container {
            padding-left: 80px;
          }

          .timeline-number {
            left: -78px;
            width: 36px;
            height: 36px;
            font-size: 16px;
          }

          .timeline-line {
            left: 15px;
          }

          .timeline-title {
            font-size: 24px;
          }

          .timeline-text {
            font-size: 16px;
          }

          .timeline-images {
            gap: 20px;
          }

          .timeline-image {
            height: 400px;
          }
          
          .timeline-content {
            padding: 24px;
          }
          
          .timeline-item:hover {
            transform: translateX(4px);
          }
          
          .timeline-image:hover {
            transform: translateY(-4px) scale(1.01);
          }
        }

        @media (max-width: 768px) {
          .about-section {
            padding: 24px 16px;
          }

          .about-header {
            margin-bottom: 40px;
          }

          .about-title {
            font-size: 32px;
          }

          .about-description {
            font-size: 16px;
          }

          .timeline-container {
            padding-left: 60px;
          }

          .timeline-number {
            left: -58px;
            width: 32px;
            height: 32px;
            font-size: 14px;
          }

          .timeline-line {
            left: 12px;
          }

          .timeline-title {
            font-size: 22px;
          }

          .timeline-text {
            font-size: 15px;
          }

          .timeline-images {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .timeline-image {
            height: 300px;
          }

          .timeline-item {
            margin-bottom: 60px;
          }
          
          .timeline-content {
            padding: 20px;
          }
        }

        @media (max-width: 640px) {
          .about-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .about-description {
            font-size: 15px;
          }

          .timeline-title {
            font-size: 20px;
          }

          .timeline-text {
            font-size: 14px;
          }

          .timeline-image {
            height: 250px;
          }

          .timeline-item {
            margin-bottom: 50px;
          }
        }

        @media (max-width: 480px) {
          .about-section {
            padding: 20px 12px;
          }

          .about-header {
            margin-bottom: 32px;
          }

          .about-title {
            font-size: 24px;
          }

          .about-description {
            font-size: 14px;
          }

          .about-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .timeline-container {
            padding-left: 50px;
          }

          .timeline-number {
            left: -48px;
            width: 28px;
            height: 28px;
            font-size: 12px;
          }

          .timeline-line {
            left: 10px;
            width: 2px;
          }

          .timeline-header {
            gap: 12px;
            margin-bottom: 16px;
          }

          .timeline-icon {
            width: 20px;
            height: 20px;
          }

          .timeline-title {
            font-size: 18px;
          }

          .timeline-text {
            font-size: 13px;
            margin-bottom: 20px;
          }

          .timeline-paragraph {
            margin-bottom: 12px;
          }

          .timeline-bullet-point {
            gap: 8px;
            margin-bottom: 8px;
          }

          .timeline-images {
            gap: 12px;
          }

          .timeline-image {
            height: 200px;
            border-radius: 12px;
          }

          .timeline-item {
            margin-bottom: 40px;
          }
          
          .timeline-content {
            padding: 16px;
          }
        }

        @media (max-width: 360px) {
          .about-section {
            padding: 16px 8px;
          }

          .about-title {
            font-size: 20px;
          }

          .about-description {
            font-size: 13px;
          }

          .timeline-container {
            padding-left: 40px;
          }

          .timeline-number {
            left: -38px;
            width: 24px;
            height: 24px;
            font-size: 10px;
          }

          .timeline-line {
            left: 8px;
          }

          .timeline-title {
            font-size: 16px;
          }

          .timeline-text {
            font-size: 12px;
          }

          .timeline-image {
            height: 180px;
          }

          .timeline-item {
            margin-bottom: 32px;
          }
          
          .timeline-content {
            padding: 12px;
          }
        }
        
        /* Accessibility - Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .animate-slide-up,
          .animate-fade-in,
          .animate-slide-in-right,
          .animate-timeline-draw,
          .animate-timeline-item,
          .animate-number-pulse,
          .animate-images-reveal {
            animation: none;
            opacity: 1;
            transform: none;
            height: auto;
          }
          
          .timeline-item:hover,
          .timeline-image:hover,
          .timeline-bullet-point:hover {
            transform: none;
          }
          
          .timeline-icon {
            animation: none !important;
          }
          
          .timeline-number::before {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default About;