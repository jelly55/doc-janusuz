import React, { useState, useEffect, useRef } from 'react';
import { User, GraduationCap, Award, Tv, Flame } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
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
    <section ref={sectionRef} style={{
      backgroundColor: '#ffffff',
      padding: '80px 0',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1600px',
        margin: '0 auto',
        padding: '0 60px'
      }}>
        {/* Header Section */}
        <div style={{
          textAlign: 'left',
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
            <Flame style={{ width: '16px', height: '16px', color: '#2563EB' }} />
            doświadczenie
          </div>
          
          <h2 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: '16px',
            lineHeight: '1.2'
          }}>
            Dr hab. n. med. Janusz Skrzypecki
          </h2>
          
          <p style={{
            fontSize: '16px',
            color: '#6B7280',
            marginBottom: '8px',
            maxWidth: '800px'
          }}>
            Najlepsze wyniki osiąga się tam, gdzie codzienna praca z pacjentem spotyka się z aktualną wiedzą naukową
          </p>
        </div>

        {/* Timeline */}
        <div style={{
          position: 'relative',
          paddingLeft: '220px'
        }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: '0',
            bottom: '0',
            width: '3px',
            backgroundColor: '#3B82F6'
          }} />

          {timelineItems.map((item, index) => (
            <div key={index} style={{
              position: 'relative',
              marginBottom: index === timelineItems.length - 1 ? '0' : '80px',
              marginLeft: '0px'
            }}>
              {/* Number circle */}
              <div style={{
                position: 'absolute',
                left: '-218px',
                top: '20px',
                width: '40px',
                height: '40px',
                backgroundColor: '#3B82F6',
                color: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 'bold',
                border: '4px solid white',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                zIndex: 10
              }}>
                {item.number}
              </div>

              {/* Content */}
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    color: '#3B82F6',
                    flexShrink: 0,
                    marginTop: '2px'
                  }}>
                    <item.icon style={{ width: '100%', height: '100%' }} />
                  </div>
                  <h3 style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#111827',
                    margin: 0
                  }}>
                    {item.title}
                  </h3>
                </div>

                <div style={{
                  fontSize: '16px',
                  color: '#374151',
                  lineHeight: '1.6',
                  marginBottom: '30px'
                }}>
                  {item.content.split('•').map((paragraph, pIndex) => (
                    <div key={pIndex} style={{
                      marginBottom: pIndex === 0 ? '12px' : '8px'
                    }}>
                      {pIndex === 0 ? (
                        paragraph.trim()
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                          <span style={{ color: '#3B82F6', fontWeight: 'bold', marginTop: '2px' }}>•</span>
                          <span>{paragraph.trim()}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Images */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px'
                }}>
                  {item.images.map((image, imgIndex) => (
                    <div key={imgIndex} style={{
                      borderRadius: '8px',
                      overflow: 'hidden',
                      backgroundColor: '#F3F4F6',
                      height: '350px'
                    }}>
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

      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="paddingLeft: 80px"] {
            padding-left: 50px !important;
          }
          
          div[style*="marginLeft: 40px"] {
            margin-left: 20px !important;
          }
          
          div[style*="left: -85px"] {
            left: -45px !important;
            width: 30px !important;
            height: 30px !important;
            font-size: 14px !important;
          }
          
          div[style*="left: 30px"] {
            left: 20px !important;
          }
          
          h2[style*="fontSize: 32px"] {
            font-size: 24px !important;
          }
          
          h3[style*="fontSize: 24px"] {
            font-size: 20px !important;
          }
          
          div[style*="gridTemplateColumns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          
          div[style*="height: 200px"] {
            height: 200px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;