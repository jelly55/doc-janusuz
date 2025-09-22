import React, { useState } from 'react';
import { Star, ArrowRight, ChevronLeft, Eye } from 'lucide-react';

const CataractTest = () => {
  const [currentStep, setCurrentStep] = useState(2);
  const [age, setAge] = useState('');
  const totalSteps = 8;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (step) => {
    setCurrentStep(step);
  };

  const getStepContent = () => {
    switch(currentStep) {
      case 1:
        return {
          title: "Witamy w teście na zaćmę",
          content: "Przygotuj się do rozpoczęcia badania wzroku."
        };
      case 2:
        return {
          title: "Ile masz lat",
          content: "age",
          isAgeInput: true
        };
      case 3:
        return {
          title: "Oceń jakość widzenia",
          content: "Oceń jakość widzenia w różnych warunkach oświetleniowych."
        };
      case 4:
        return {
          title: "Test wrażliwości",
          content: "Sprawdzimy wrażliwość na światło i kontrast."
        };
      case 5:
        return {
          title: "Widzenie kolorów",
          content: "Ocena widzenia kolorów i percepcji głębi."
        };
      case 6:
        return {
          title: "Widzenie nocne",
          content: "Test widzenia nocnego i w słabym oświetleniu."
        };
      case 7:
        return {
          title: "Pole widzenia",
          content: "Sprawdzenie pola widzenia i widzenia obwodowego."
        };
      case 8:
        return {
          title: "Podsumowanie",
          content: "Podsumowanie wyników i rekomendacje."
        };
      default:
        return {
          title: "Test krok",
          content: "Treść testu"
        };
    }
  };

  const stepContent = getStepContent();

  return (
    <section style={{
      backgroundColor: '#E5E7EB',
      minHeight: '100vh',
      padding: '100px 40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      backgroundImage: `
        linear-gradient(90deg, #D1D5DB 1px, transparent 1px),
        linear-gradient(180deg, #D1D5DB 1px, transparent 1px),
        radial-gradient(ellipse at top right, transparent 20%, #E5E7EB 70%),
        radial-gradient(ellipse at bottom left, transparent 20%, #E5E7EB 70%)
      `,
      backgroundSize: '80px 80px, 80px 80px, 100% 100%, 100% 100%'
    }}>
      {/* Pagination */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        marginBottom: '100px'
      }}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((num, index) => (
          <React.Fragment key={num}>
            {index > 0 && (
              <div style={{
                width: '100px',
                height: '4px',
                backgroundColor: '#D1D5DB'
              }} />
            )}
            <button
              onClick={() => handleStepClick(num)}
              style={{
                width: num === 1 ? '36px' : '52px',
                height: num === 1 ? '36px' : '52px',
                backgroundColor: 
                  num < currentStep ? '#10B981' : 
                  num === currentStep ? '#3B82F6' : '#F3F4F6',
                borderRadius: num === 1 ? '50%' : '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                if (num !== currentStep && num >= currentStep) {
                  e.target.style.backgroundColor = '#E5E7EB';
                }
              }}
              onMouseOut={(e) => {
                if (num !== currentStep) {
                  e.target.style.backgroundColor = 
                    num < currentStep ? '#10B981' : '#F3F4F6';
                }
              }}
            >
              <span style={{
                color: num < currentStep ? 'white' : 
                       num === currentStep ? 'white' : '#6B7280',
                fontSize: num === 1 ? '16px' : '20px',
                fontWeight: 'bold'
              }}>
                {num === 1 && num < currentStep ? '✓' : num}
              </span>
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Main Card */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '32px',
        padding: '80px',
        maxWidth: '900px',
        width: '100%',
        boxShadow: '0 20px 40px -3px rgba(0, 0, 0, 0.1)',
        position: 'relative'
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '16px',
          backgroundColor: '#EFF6FF',
          color: '#2563EB',
          padding: '16px 32px',
          borderRadius: '40px',
          fontSize: '18px',
          fontWeight: '500',
          marginBottom: '40px',
          border: '1px solid #DBEAFE'
        }}>
          <Star style={{ width: '24px', height: '24px', color: '#2563EB' }} />
          Test na zaćmę
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: '52px',
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: '16px',
          lineHeight: '1.2'
        }}>
          Zrób test na zaćmę!
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: '22px',
          color: '#6B7280',
          marginBottom: '60px'
        }}>
          dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
        </p>

        {/* Content Area */}
        <div style={{ marginBottom: '60px' }}>
          {stepContent.isAgeInput ? (
            <div>
              <label style={{
                display: 'block',
                fontSize: '22px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '16px'
              }}>
                {stepContent.title}
              </label>
              
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Age i.e 12"
                style={{
                  width: '100%',
                  padding: '24px 28px',
                  border: '2px solid #D1D5DB',
                  borderRadius: '16px',
                  fontSize: '20px',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  backgroundColor: '#ffffff'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                onBlur={(e) => e.target.style.borderColor = '#D1D5DB'}
              />
            </div>
          ) : (
            <div style={{
              backgroundColor: '#F9FAFB',
              borderRadius: '20px',
              padding: '50px',
              textAlign: 'center',
              minHeight: '250px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                backgroundColor: '#3B82F6',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '30px'
              }}>
                <Eye style={{ width: '36px', height: '36px', color: 'white' }} />
              </div>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '20px'
              }}>
                {stepContent.title}
              </h2>
              <p style={{
                fontSize: '18px',
                color: '#6B7280',
                lineHeight: '1.6',
                maxWidth: '500px'
              }}>
                {stepContent.content}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <button 
            onClick={handlePrevious}
            disabled={currentStep === 1}
            style={{
              backgroundColor: currentStep === 1 ? '#F3F4F6' : '#E5E7EB',
              color: currentStep === 1 ? '#9CA3AF' : '#374151',
              padding: '16px 32px',
              borderRadius: '16px',
              border: 'none',
              fontSize: '18px',
              fontWeight: '600',
              cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => {
              if (currentStep !== 1) {
                e.target.style.backgroundColor = '#D1D5DB';
              }
            }}
            onMouseOut={(e) => {
              if (currentStep !== 1) {
                e.target.style.backgroundColor = '#E5E7EB';
              }
            }}
          >
            <ChevronLeft style={{ width: '20px', height: '20px' }} />
            Poprzedni
          </button>

          <div style={{
            fontSize: '16px',
            color: '#6B7280',
            fontWeight: '500'
          }}>
            {currentStep} z {totalSteps}
          </div>

          <button 
            onClick={handleNext}
            disabled={currentStep === totalSteps}
            style={{
              backgroundColor: currentStep === totalSteps ? '#F3F4F6' : '#3B82F6',
              color: currentStep === totalSteps ? '#9CA3AF' : 'white',
              padding: '20px 40px',
              borderRadius: '16px',
              border: 'none',
              fontSize: '20px',
              fontWeight: '600',
              cursor: currentStep === totalSteps ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => {
              if (currentStep !== totalSteps) {
                e.target.style.backgroundColor = '#2563EB';
              }
            }}
            onMouseOut={(e) => {
              if (currentStep !== totalSteps) {
                e.target.style.backgroundColor = '#3B82F6';
              }
            }}
          >
            Następne
            <ArrowRight style={{ width: '24px', height: '24px' }} />
          </button>
        </div>
      </div>


    </section>
  );
};

export default CataractTest;