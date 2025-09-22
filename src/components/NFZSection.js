import React from 'react';
import { Star, Globe, Shield } from 'lucide-react';

const NFZSection = () => {
  return (
    <section style={{
      backgroundColor: '#ffffff',
      padding: '160px 60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: '1600px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '120px',
        alignItems: 'center'
      }}>
        {/* Left side - Image */}
        <div style={{
          position: 'relative',
          backgroundColor: '#ffffff',
          padding: '32px',
          borderRadius: '32px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          border: '1px solid #F3F4F6'
        }}>
          <img 
            src="/use1.png"
            alt="Happy elderly couple"
            style={{
              width: '100%',
              height: '500px',
              objectFit: 'cover',
              borderRadius: '24px'
            }}
          />
        </div>

        {/* Right side - Content */}
        <div>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: '#EEF2FF',
            color: '#4F46E5',
            padding: '12px 20px',
            borderRadius: '24px',
            fontSize: '16px',
            fontWeight: '500',
            marginBottom: '40px'
          }}>
            <Star style={{ width: '18px', height: '18px', fill: '#4F46E5' }} />
            ile to kosztuje
          </div>

          {/* Title */}
          <h2 style={{
            fontSize: '56px',
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: '28px',
            lineHeight: '1.1'
          }}>
            NFZ lub prywatnie?
          </h2>

          {/* Subtitle */}
          <p style={{
            fontSize: '20px',
            color: '#6B7280',
            marginBottom: '56px',
            lineHeight: '1.6'
          }}>
            Wszystkie zabiegi wykonuje według tych samych standardów bezpieczeństwa i 
            precyzji, niezależnie od formy finansowania.
          </p>

          {/* Options */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px'
          }}>
            {/* Private Option */}
            <div style={{
              display: 'flex',
              gap: '24px',
              alignItems: 'flex-start',
              backgroundColor: '#ffffff',
              padding: '32px',
              borderRadius: '24px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
              border: '1px solid #F3F4F6'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                backgroundColor: '#EEF2FF',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Globe style={{ width: '28px', height: '28px', color: '#4F46E5' }} />
              </div>
              <div>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '600',
                  color: '#1F2937',
                  marginBottom: '16px'
                }}>
                  Ścieżka prywatna
                </h3>
                <p style={{
                  fontSize: '18px',
                  color: '#6B7280',
                  lineHeight: '1.6'
                }}>
                  Ścieżka prywatna daje szersze możliwości wyboru: krótki czas oczekiwania oraz 
                  możliwość personalizowanego wyboru soczewki wewnątrzgałkowej (monofokal plus, 
                  EDOF, wieloogniskowa) na podstawie najbardziej precyzyjnych pomiarów
                </p>
              </div>
            </div>

            {/* NFZ Option */}
            <div style={{
              display: 'flex',
              gap: '24px',
              alignItems: 'flex-start',
              backgroundColor: '#ffffff',
              padding: '32px',
              borderRadius: '24px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
              border: '1px solid #F3F4F6'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                backgroundColor: '#F0F9FF',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Shield style={{ width: '28px', height: '28px', color: '#0EA5E9' }} />
              </div>
              <div>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '600',
                  color: '#1F2937',
                  marginBottom: '16px'
                }}>
                  NFZ
                </h3>
                <p style={{
                  fontSize: '18px',
                  color: '#6B7280',
                  lineHeight: '1.6'
                }}>
                  Zabieg w ramach NFZ pozostaje w pełni bezpieczny i skuteczny, lecz obejmuje 
                  standardową soczewkę jednoogniskową. Efekt operacji również jest satysfakcjonujący, 
                  lecz pacjent nie ma możliwości wyboru soczewki wewnątrzgałkowej i musi nosić po 
                  operacji okulary do bliży i pracy przy komputerze.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NFZSection;