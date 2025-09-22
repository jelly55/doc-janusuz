import React, { useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';

const LensComparison = () => {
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
    <section style={{
      backgroundColor: '#ffffff',
      padding: '80px 0'
    }}>
      <div style={{
        padding: '0 60px',
        maxWidth: '1600px',
        margin: '0 auto'
      }}>
        {/* Header */}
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
            <Star style={{ width: '16px', height: '16px', color: '#2563EB' }} />
            Soczewki
          </div>
          
          <h2 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: '24px',
            lineHeight: '1.2'
          }}>
            Soczewka, która zmienia wszystko
          </h2>
          
          <p style={{
            fontSize: '16px',
            color: '#6B7280',
            maxWidth: '900px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Wybór soczewki wewnątrzgałkowej to kluczowy moment przed operacją zaćmy. To decyzja, którą lekarz powinien podjąć wspólnie z pacjentem po dogłębnej analizie i zrozumieniu indywidualnych potrzeb pacjenta Łączę wiedzę z optyki oka, doświadczenie chirurgiczne oraz aktualne dane naukowe, aby zaproponować rozwiązanie, które zapewni nie tylko najlepszy komfort widzenia, ale także najwyższą jakość życia po operacji.
          </p>
        </div>

        {/* Lens Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          marginBottom: '60px'
        }}>
          {lensTypes.map((lens, index) => (
            <div key={index} style={{
              backgroundColor: '#ffffff',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              padding: '30px',
              position: 'relative'
            }}>
              {/* Title and arrow */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px'
              }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: '#111827',
                  margin: 0,
                  flex: 1
                }}>
                  {lens.title}
                </h3>
                <ArrowRight style={{
                  width: '20px',
                  height: '20px',
                  color: '#6B7280'
                }} />
              </div>
              
              {/* Description */}
              <p style={{
                fontSize: '14px',
                color: '#4B5563',
                lineHeight: '1.5',
                marginBottom: '30px'
              }}>
                {lens.description}
              </p>
              
              {/* Vision examples */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '12px'
              }}>
                <div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Dal
                  </div>
                  <div style={{
                    width: '100%',
                    height: '80px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    backgroundColor: '#F3F4F6'
                  }}>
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
                
                <div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Odległość pośrednia
                  </div>
                  <div style={{
                    width: '100%',
                    height: '80px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    backgroundColor: '#F3F4F6'
                  }}>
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
                
                <div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Bliz
                  </div>
                  <div style={{
                    width: '100%',
                    height: '80px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    backgroundColor: '#F3F4F6'
                  }}>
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

      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
          
          h2[style*="fontSize: 36px"] {
            font-size: 28px !important;
          }
          
          h3[style*="fontSize: 20px"] {
            font-size: 18px !important;
          }
          
          div[style*="gridTemplateColumns: 1fr 1fr 1fr"] {
            gap: 8px !important;
          }
          
          div[style*="height: 80px"] {
            height: 60px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default LensComparison;