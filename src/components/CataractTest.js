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
    <section id="CataractTest" className="cataract-section">
      {/* Pagination */}
      <div className="pagination-container">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((num, index) => (
          <React.Fragment key={num}>
            {index > 0 && (
              <div className="pagination-line" />
            )}
            <button
              onClick={() => handleStepClick(num)}
              className="pagination-button"
              style={{
                width: num === 1 ? '36px' : '52px',
                height: num === 1 ? '36px' : '52px',
                backgroundColor: 
                  num < currentStep ? '#10B981' : 
                  num === currentStep ? '#2563eb' : '#F3F4F6',
                borderRadius: num === 1 ? '50%' : '16px',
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
              <span className="pagination-number" style={{
                color: num < currentStep ? 'white' : 
                       num === currentStep ? 'white' : '#6B7280',
                fontSize: num === 1 ? '16px' : '20px',
              }}>
                {num === 1 && num < currentStep ? '✓' : num}
              </span>
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Main Card */}
      <div className="main-card">
        {/* Badge */}
        <div className="test-badge">
          <Star style={{ width: '16px', height: '16px' }} />
          Test na zaćmę
        </div>

        {/* Title */}
        <h1 className="test-title">
          Zrób <span style={{ color: '#2563eb' }}>test na zaćmę!</span>
        </h1>

        {/* Subtitle */}
        <p className="test-subtitle">
          dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
        </p>

        {/* Content Area */}
        <div className="content-area">
          {stepContent.isAgeInput ? (
            <div>
              <label className="age-label">
                {stepContent.title}
              </label>
              
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Age i.e 12"
                className="age-input"
                onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
              />
            </div>
          ) : (
            <div className="step-content">
              <div className="step-icon">
                <Eye style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <h2 className="step-title">
                {stepContent.title}
              </h2>
              <p className="step-description">
                {stepContent.content}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="navigation">
          <button 
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="nav-button prev-button"
            style={{
              backgroundColor: currentStep === 1 ? '#F3F4F6' : '#e5e7eb',
              color: currentStep === 1 ? '#9CA3AF' : '#374151',
              cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
            }}
            onMouseOver={(e) => {
              if (currentStep !== 1) {
                e.target.style.backgroundColor = '#d1d5db';
              }
            }}
            onMouseOut={(e) => {
              if (currentStep !== 1) {
                e.target.style.backgroundColor = '#e5e7eb';
              }
            }}
          >
            <ChevronLeft style={{ width: '20px', height: '20px' }} />
            Poprzedni
          </button>

          <div className="step-indicator">
            {currentStep} z {totalSteps}
          </div>

          <button 
            onClick={handleNext}
            disabled={currentStep === totalSteps}
            className="nav-button next-button"
            style={{
              backgroundColor: currentStep === totalSteps ? '#F3F4F6' : '#2563eb',
              color: currentStep === totalSteps ? '#9CA3AF' : 'white',
              cursor: currentStep === totalSteps ? 'not-allowed' : 'pointer',
            }}
            onMouseOver={(e) => {
              if (currentStep !== totalSteps) {
                e.target.style.backgroundColor = '#1d4ed8';
              }
            }}
            onMouseOut={(e) => {
              if (currentStep !== totalSteps) {
                e.target.style.backgroundColor = '#2563eb';
              }
            }}
          >
            Następne
            <ArrowRight style={{ width: '20px', height: '20px' }} />
          </button>
        </div>
      </div>

      <style jsx>{`
        .cataract-section {
          background-color: #e5e7eb;
          min-height: 100vh;
          padding: 48px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          background-image: 
            linear-gradient(90deg, #d1d5db 1px, transparent 1px),
            linear-gradient(180deg, #d1d5db 1px, transparent 1px),
            radial-gradient(ellipse at top right, transparent 20%, #e5e7eb 70%),
            radial-gradient(ellipse at bottom left, transparent 20%, #e5e7eb 70%);
          background-size: 80px 80px, 80px 80px, 100% 100%, 100% 100%;
        }

        .pagination-container {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 80px;
        }

        .pagination-line {
          width: 100px;
          height: 4px;
          background-color: #d1d5db;
        }

        .pagination-button {
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }

        .pagination-number {
          font-weight: bold;
        }

        .main-card {
          background-color: #ffffff;
          border-radius: 32px;
          padding: 80px;
          max-width: 900px;
          width: 100%;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          position: relative;
        }

        .test-badge {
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
        }

        .test-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 24px;
          line-height: 1.1;
        }

        .test-subtitle {
          font-size: 20px;
          color: #4b5563;
          margin-bottom: 60px;
          line-height: 1.6;
        }

        .content-area {
          margin-bottom: 60px;
        }

        .age-label {
          display: block;
          font-size: 32px;
          font-weight: 600;
          color: #2563eb;
          margin-bottom: 24px;
        }

        .age-input {
          width: 100%;
          padding: 24px 28px;
          border: 2px solid #d1d5db;
          border-radius: 16px;
          font-size: 20px;
          outline: none;
          transition: border-color 0.2s;
          background-color: #ffffff;
        }

        .step-content {
          background-color: #f9fafb;
          border-radius: 16px;
          padding: 50px;
          text-align: center;
          min-height: 250px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .step-icon {
          width: 80px;
          height: 80px;
          background-color: #2563eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 32px;
        }

        .step-title {
          font-size: 32px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        .step-description {
          font-size: 18px;
          color: #4b5563;
          line-height: 1.6;
          max-width: 500px;
          margin: 0;
        }

        .navigation {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-button {
          padding: 16px 32px;
          border-radius: 8px;
          border: none;
          font-size: 16px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: background-color 0.2s;
        }

        .next-button {
          padding: 16px 32px;
          font-size: 16px;
        }

        .step-indicator {
          font-size: 16px;
          color: #6b7280;
          font-weight: 500;
        }

        /* Large desktop screens */
        @media (max-width: 1400px) {
          .main-card {
            max-width: 800px;
            padding: 60px;
          }

          .test-title {
            font-size: 48px;
          }

          .step-title {
            font-size: 28px;
          }

          .age-label {
            font-size: 28px;
          }
        }

        /* Large tablets */
        @media (max-width: 1200px) {
          .test-title {
            font-size: 44px;
          }

          .test-subtitle {
            font-size: 18px;
          }

          .step-title {
            font-size: 26px;
          }

          .step-description {
            font-size: 17px;
          }

          .age-label {
            font-size: 26px;
          }
        }

        /* Tablets */
        @media (max-width: 1024px) {
          .cataract-section {
            padding: 32px 20px;
          }

          .pagination-container {
            margin-bottom: 48px;
          }

          .main-card {
            padding: 40px;
            max-width: 700px;
          }

          .test-title {
            font-size: 38px;
            line-height: 1.2;
          }

          .test-subtitle {
            font-size: 17px;
            margin-bottom: 40px;
          }

          .step-title {
            font-size: 24px;
          }

          .step-description {
            font-size: 16px;
          }

          .age-label {
            font-size: 24px;
          }

          .step-content {
            padding: 40px;
            min-height: 200px;
          }

          .step-icon {
            width: 60px;
            height: 60px;
            margin-bottom: 24px;
          }

          .pagination-line {
            width: 60px;
          }

          .pagination-container {
            gap: 15px;
          }
        }

        /* Small tablets */
        @media (max-width: 768px) {
          .cataract-section {
            padding: 24px 16px;
          }

          .main-card {
            padding: 32px;
            max-width: 600px;
          }

          .test-title {
            font-size: 32px;
          }

          .test-subtitle {
            font-size: 16px;
          }

          .step-title {
            font-size: 22px;
          }

          .step-description {
            font-size: 15px;
          }

          .age-label {
            font-size: 22px;
          }

          .age-input {
            padding: 20px 24px;
            font-size: 18px;
          }

          .step-content {
            padding: 32px;
            min-height: 180px;
          }

          .navigation {
            flex-direction: column;
            gap: 16px;
          }

          .nav-button {
            width: 100%;
            justify-content: center;
          }

          .step-indicator {
            order: -1;
          }
        }

        /* Large phones */
        @media (max-width: 640px) {
          .test-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .test-subtitle {
            font-size: 15px;
          }

          .step-title {
            font-size: 20px;
          }

          .step-description {
            font-size: 14px;
          }

          .age-label {
            font-size: 20px;
          }

          .pagination-container {
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
          }

          .pagination-line {
            display: none;
          }
        }

        /* Small phones */
        @media (max-width: 480px) {
          .cataract-section {
            padding: 20px 12px;
          }

          .main-card {
            padding: 24px;
            border-radius: 20px;
          }

          .test-title {
            font-size: 24px;
          }

          .test-subtitle {
            font-size: 14px;
            margin-bottom: 40px;
          }

          .test-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .step-title {
            font-size: 18px;
          }

          .step-description {
            font-size: 13px;
          }

          .age-label {
            font-size: 18px;
            margin-bottom: 16px;
          }

          .age-input {
            padding: 16px 20px;
            font-size: 16px;
          }

          .step-content {
            padding: 24px;
            min-height: 150px;
          }

          .step-icon {
            width: 50px;
            height: 50px;
            margin-bottom: 16px;
          }

          .nav-button {
            padding: 12px 24px;
            font-size: 14px;
          }

          .step-indicator {
            font-size: 14px;
          }

          .pagination-button {
            width: 40px !important;
            height: 40px !important;
          }

          .pagination-number {
            font-size: 14px !important;
          }
        }

        /* Extra small phones */
        @media (max-width: 360px) {
          .cataract-section {
            padding: 16px 8px;
          }

          .main-card {
            padding: 20px;
          }

          .test-title {
            font-size: 20px;
          }

          .test-subtitle {
            font-size: 13px;
          }

          .step-title {
            font-size: 16px;
          }

          .step-description {
            font-size: 12px;
          }

          .age-label {
            font-size: 16px;
          }

          .age-input {
            padding: 14px 16px;
            font-size: 14px;
          }

          .step-content {
            padding: 20px;
          }

          .nav-button {
            padding: 10px 20px;
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
};

export default CataractTest;