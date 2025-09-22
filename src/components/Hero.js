import React from 'react';
import { Users, Award } from 'lucide-react';

const Hero = () => {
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
      position: 'relative'
    }}>
      {/* Square box pattern background */}
      <div 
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
      
      {/* Light blue accent boxes */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        <div style={{ position: 'absolute', left: '67.2px', top: '134.4px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.4 }} />
        <div style={{ position: 'absolute', left: '235.2px', top: '67.2px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '134.4px', top: '268.8px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.45 }} />
        <div style={{ position: 'absolute', left: '369.6px', top: '168px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.3 }} />
        <div style={{ position: 'absolute', left: '0px', top: '235.2px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.4 }} />
        <div style={{ position: 'absolute', left: '302.4px', top: '33.6px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '168px', top: '201.6px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.4 }} />
        <div style={{ position: 'absolute', left: '403.2px', top: '100.8px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.45 }} />
        <div style={{ position: 'absolute', left: '100.8px', top: '67.2px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.3 }} />
        <div style={{ position: 'absolute', left: '268.8px', top: '235.2px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '33.6px', top: '168px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '336px', top: '268.8px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.4 }} />
        <div style={{ position: 'absolute', left: '201.6px', top: '33.6px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.3 }} />
        <div style={{ position: 'absolute', left: '470.4px', top: '201.6px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.45 }} />
        <div style={{ position: 'absolute', left: '67.2px', top: '302.4px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '436.8px', top: '67.2px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.3 }} />
        <div style={{ position: 'absolute', left: '134.4px', top: '134.4px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.4 }} />
        <div style={{ position: 'absolute', left: '369.6px', top: '302.4px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '268.8px', top: '168px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.45 }} />
        <div style={{ position: 'absolute', left: '0px', top: '100.8px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.3 }} />
        <div style={{ position: 'absolute', left: '403.2px', top: '235.2px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '168px', top: '67.2px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.4 }} />
        <div style={{ position: 'absolute', left: '302.4px', top: '201.6px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.3 }} />
        <div style={{ position: 'absolute', left: '100.8px', top: '235.2px', width: '33.6px', height: '33.6px', backgroundColor: '#93c5fd', opacity: 0.35 }} />
        <div style={{ position: 'absolute', left: '235.2px', top: '302.4px', width: '33.6px', height: '33.6px', backgroundColor: '#bfdbfe', opacity: 0.45 }} />
      </div>
      
      {/* Main content container */}
      <div style={{
        width: '100%',
        padding: '48px 24px',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
          maxWidth: '1800px',
          margin: '0 auto'
        }}>
          {/* Left content */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
            paddingLeft: '80px'
          }}>
            <div style={{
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
              width: 'fit-content'
            }}>
              <Users style={{ width: '16px', height: '16px' }} />
              Dołącz do 1000+ pacjentów
            </div>
            
            <div>
              <h1 style={{
                fontSize: '56px',
                fontWeight: 'bold',
                color: '#111827',
                lineHeight: '1.1',
                marginBottom: '24px'
              }}>
                Operacja zaćmy trwa<br />
                minuty. Efekt zmienia<br />
                <span style={{ color: '#2563eb' }}>
                  resztę życia.
                </span>
              </h1>
            </div>
            
            <div>
              <h2 style={{
                fontSize: '32px',
                color: '#2563eb',
                fontWeight: '600',
                marginBottom: '16px'
              }}>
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
            
            <p style={{
              fontSize: '20px',
              color: '#4b5563',
              lineHeight: '1.6',
              maxWidth: '512px'
            }}>
              Dołącz do ponad <span style={{ color: '#2563eb', fontWeight: '600' }}>1000 moich pacjentów</span>, którzy cieszą się lepszym widzeniem
              po operacji usunięcia zaćmy
            </p>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              <div style={{
                display: 'flex',
                gap: '16px'
              }}>
                <button 
                  onClick={() => scrollToSection('#testimonials-booking')}
                  style={{
                    backgroundColor: '#2563eb',
                    color: 'white',
                    padding: '16px 32px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#1d4ed8'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#2563eb'}
                >
                  Umów konsultację
                </button>
                
                <button 
                  onClick={() => scrollToSection('#about')}
                  style={{
                    border: '2px solid #d1d5db',
                    color: '#374151',
                    padding: '16px 32px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.borderColor = '#2563eb';
                    e.target.style.color = '#2563eb';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.borderColor = '#d1d5db';
                    e.target.style.color = '#374151';
                  }}
                >
                  Dowiedz się więcej
                </button>
              </div>
              
              <button 
                onClick={() => scrollToSection('#CataractTest')}
                style={{
                  color: '#2563eb',
                  fontWeight: '500',
                  fontSize: '18px',
                  textDecoration: 'underline',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: 0,
                  transition: 'color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.color = '#1d4ed8'}
                onMouseOut={(e) => e.target.style.color = '#2563eb'}
              >
                Zrób test na zaćmę
              </button>
            </div>
          </div>
          
          {/* Right content - Doctor photo */}
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            paddingRight: '80px'
          }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                width: '580px',
                height: '680px',
                backgroundColor: '#e5e7eb',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
              }}>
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
      
      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
            text-align: center !important;
          }
          
          div[style*="paddingLeft: 40px"] {
            padding-left: 0 !important;
          }
          
          div[style*="paddingRight: 40px"] {
            padding-right: 0 !important;
          }
          
          div[style*="justifyContent: flex-end"] {
            justify-content: center !important;
          }
          
          h1[style*="fontSize: 56px"] {
            font-size: 48px !important;
          }
          
          div[style*="width: 480px"] {
            width: 400px !important;
            height: 480px !important;
          }
        }
        
        @media (max-width: 768px) {
          h1[style*="fontSize: 56px"] {
            font-size: 36px !important;
          }
          
          h2[style*="fontSize: 32px"] {
            font-size: 24px !important;
          }
          
          p[style*="fontSize: 20px"] {
            font-size: 18px !important;
          }
          
          div[style*="width: 480px"] {
            width: 320px !important;
            height: 400px !important;
          }
          
          div[style*="flexDirection: column"] button {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;