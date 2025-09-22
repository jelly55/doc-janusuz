import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Shield, Eye, Award, Zap, Users, Volume2, VolumeX, Maximize } from 'lucide-react';

const Overview = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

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

  const achievements = [
    {
      icon: Shield,
      title: "Ponad 1000 operacji zakończonych sukcesem",
      description: "",
      color: "#E0F2FE"
    },
    {
      icon: Eye,
      title: "Najnowsze soczewki wewnątrzgałkowe",
      description: "",
      color: "#E0F2FE"
    },
    {
      icon: Award,
      title: "Operacja w ramach NFZ lub prywatnie",
      description: "",
      color: "#E0F2FE"
    },
    {
      icon: Users,
      title: "Maksymalna dbałość o wynik i komfort pacjenta",
      description: "",
      color: "#E0F2FE"
    },
    {
      icon: Zap,
      title: "Najnowszy sprzęt i technologia",
      description: "",
      color: "#E0F2FE"
    }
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
  };

  return (
    <section ref={sectionRef} style={{
      padding: '80px 0',
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1600px',
        margin: '0 auto',
        padding: '0 60px',
        width: '100%'
      }}>
        {/* Header Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#EFF6FF',
            color: '#2563EB',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '24px',
            border: '1px solid #DBEAFE'
          }}>
            <span>🩺</span>
            Dlaczego ja?
          </div>
          
          <h2 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: '16px',
            lineHeight: '1.2'
          }}>
            dr hab. n. med. <span style={{ color: '#2563EB' }}>Janusz Skrzypecki</span>
          </h2>
          
          <p style={{
            fontSize: '18px',
            color: '#6B7280',
            marginBottom: '8px'
          }}>
            Dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
          </p>
          
          <p style={{
            fontSize: '16px',
            color: '#9CA3AF',
            fontStyle: 'italic'
          }}>
            Precyzja nie jest celem, jest punktem wyjścia
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '120px',
          alignItems: 'start'
        }}>
          {/* Left side - Video Player */}
          <div>
            <div style={{
              position: 'relative',
              backgroundColor: '#3B82F6',
              borderRadius: '20px',
              overflow: 'hidden',
              aspectRatio: '16/20'
            }}>
              {/* Instagram Reel Embed */}
              <iframe
                ref={videoRef}
                src="https://www.instagram.com/reel/DNvNqpO0DIt/embed"
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
                frameBorder="0"
                scrolling="no"
                allowtransparency="true"
                allow="encrypted-media"
              />
              
              {/* Play button overlay */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'white',
                fontSize: '14px'
              }}>
                <Play style={{ width: '16px', height: '16px' }} />
                Play
              </div>
            </div>

            {/* Testimonial text */}
            <div style={{
              marginTop: '16px',
              fontSize: '14px',
              color: '#6B7280'
            }}>
              Testimonial in text goes here. Testimonial in text goes here.
            </div>

            {/* User info */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginTop: '12px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#E5E7EB',
                overflow: 'hidden'
              }}>
                <img 
                  src="https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=50"
                  alt="User"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <span style={{
                fontSize: '14px',
                color: '#374151',
                fontWeight: '500'
              }}>
                umor@meetgoldlux.com
              </span>
            </div>
          </div>

          {/* Right side - Achievements */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  backgroundColor: '#F8FAFC',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: achievement.color,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <achievement.icon style={{ 
                    width: '24px', 
                    height: '24px', 
                    color: '#0EA5E9' 
                  }} />
                </div>
                
                <div>
                  <h3 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#111827',
                    margin: 0,
                    lineHeight: '1.4'
                  }}>
                    {achievement.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          
          h2[style*="fontSize: 42px"] {
            font-size: 32px !important;
          }
          
          div[style*="aspectRatio: 16/20"] {
            aspect-ratio: 16/18 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Overview;