import React from 'react';
import { Star, Globe, Shield } from 'lucide-react';

const NFZSection = () => {
  return (
    <section className="nfz-section">
      <div className="nfz-container">
        {/* Left side - Image */}
        <div className="nfz-image">
          <img 
            src="/use1.png"
            alt="Happy elderly couple"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
            onError={(e) => {
              e.target.src = "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600";
            }}
          />
        </div>

        {/* Right side - Content */}
        <div className="nfz-content">
          {/* Badge */}
          <div className="nfz-badge">
            <Star style={{ width: '16px', height: '16px' }} />
            ile to kosztuje
          </div>

          {/* Title */}
          <h2 className="nfz-title">
            <span style={{ color: '#2563eb' }}>NFZ</span> lub prywatnie?
          </h2>

          {/* Subtitle */}
          <p className="nfz-subtitle">
            Wszystkie zabiegi wykonuje według tych samych standardów bezpieczeństwa i 
            precyzji, niezależnie od formy finansowania.
          </p>

          {/* Options */}
          <div className="nfz-options">
            {/* Private Option */}
            <div className="nfz-option">
              <div className="nfz-option-icon" style={{ backgroundColor: '#eff6ff' }}>
                <Globe style={{ width: '24px', height: '24px', color: '#2563eb' }} />
              </div>
              <div className="nfz-option-content">
                <h3 className="nfz-option-title">
                  Ścieżka prywatna
                </h3>
                <p className="nfz-option-description">
                  Ścieżka prywatna daje szersze możliwości wyboru: krótki czas oczekiwania oraz 
                  możliwość personalizowanego wyboru soczewki wewnątrzgałkowej (monofokal plus, 
                  EDOF, wieloogniskowa) na podstawie najbardziej precyzyjnych pomiarów
                </p>
              </div>
            </div>

            {/* NFZ Option */}
            <div className="nfz-option">
              <div className="nfz-option-icon" style={{ backgroundColor: '#eff6ff' }}>
                <Shield style={{ width: '24px', height: '24px', color: '#2563eb' }} />
              </div>
              <div className="nfz-option-content">
                <h3 className="nfz-option-title">
                  NFZ
                </h3>
                <p className="nfz-option-description">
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

      <style jsx>{`
        .nfz-section {
          background-color: #ffffff;
          padding: 48px 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
        }

        .nfz-container {
          max-width: 1800px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .nfz-image {
          position: relative;
          background-color: #ffffff;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #dbeafe;
          height: 580px;
          overflow: hidden;
        }

        .nfz-content {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .nfz-badge {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background-color: #eff6ff;
          color: #2563eb;
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          border: 1px solid #dbeafe;
          width: fit-content;
        }

        .nfz-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin: 0;
          line-height: 1.1;
        }

        .nfz-subtitle {
          font-size: 20px;
          color: #4b5563;
          line-height: 1.6;
          margin: 0;
        }

        .nfz-options {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .nfz-option {
          display: flex;
          gap: 24px;
          align-items: flex-start;
          background-color: #ffffff;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          border: 1px solid #dbeafe;
          transition: all 0.2s;
        }

        .nfz-option:hover {
          border-color: #2563eb;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }

        .nfz-option-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .nfz-option-content {
          flex: 1;
        }

        .nfz-option-title {
          font-size: 24px;
          font-weight: 600;
          color: #111827;
          margin: 0 0 16px 0;
          line-height: 1.3;
        }

        .nfz-option-description {
          font-size: 18px;
          color: #4b5563;
          line-height: 1.6;
          margin: 0;
        }

        /* Large desktop screens */
        @media (max-width: 1400px) {
          .nfz-container {
            max-width: 1200px;
            gap: 60px;
          }

          .nfz-title {
            font-size: 48px;
          }

          .nfz-image {
            height: 480px;
          }

          .nfz-option-title {
            font-size: 22px;
          }
        }

        /* Large tablets */
        @media (max-width: 1200px) {
          .nfz-title {
            font-size: 44px;
          }

          .nfz-subtitle {
            font-size: 18px;
          }

          .nfz-option-title {
            font-size: 20px;
          }

          .nfz-option-description {
            font-size: 17px;
          }
        }

        /* Tablets */
        @media (max-width: 1024px) {
          .nfz-section {
            padding: 32px 20px;
          }

          .nfz-container {
            grid-template-columns: 1fr;
            gap: 48px;
            text-align: center;
          }

          .nfz-content {
            align-items: center;
            order: 2;
          }

          .nfz-image {
            order: 1;
            height: 420px;
            justify-self: center;
            max-width: 600px;
          }

          .nfz-title {
            font-size: 38px;
            line-height: 1.2;
            text-align: center;
          }

          .nfz-subtitle {
            font-size: 17px;
            text-align: center;
            max-width: 600px;
          }

          .nfz-options {
            width: 100%;
            max-width: 700px;
          }

          .nfz-option {
            text-align: left;
          }
        }

        /* Small tablets */
        @media (max-width: 768px) {
          .nfz-section {
            padding: 24px 16px;
          }

          .nfz-container {
            gap: 40px;
          }

          .nfz-content {
            gap: 24px;
          }

          .nfz-title {
            font-size: 32px;
          }

          .nfz-subtitle {
            font-size: 16px;
          }

          .nfz-image {
            height: 350px;
            padding: 24px;
          }

          .nfz-options {
            gap: 24px;
          }

          .nfz-option {
            padding: 24px;
            gap: 16px;
          }

          .nfz-option-icon {
            width: 40px;
            height: 40px;
          }

          .nfz-option-title {
            font-size: 18px;
            margin-bottom: 12px;
          }

          .nfz-option-description {
            font-size: 15px;
          }
        }

        /* Large phones */
        @media (max-width: 640px) {
          .nfz-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .nfz-subtitle {
            font-size: 15px;
          }

          .nfz-image {
            height: 300px;
          }

          .nfz-option-title {
            font-size: 16px;
          }

          .nfz-option-description {
            font-size: 14px;
          }
        }

        /* Small phones */
        @media (max-width: 480px) {
          .nfz-section {
            padding: 20px 12px;
          }

          .nfz-container {
            gap: 32px;
          }

          .nfz-content {
            gap: 20px;
          }

          .nfz-title {
            font-size: 24px;
          }

          .nfz-subtitle {
            font-size: 14px;
          }

          .nfz-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .nfz-image {
            height: 250px;
            padding: 16px;
            border-radius: 12px;
          }

          .nfz-options {
            gap: 20px;
          }

          .nfz-option {
            padding: 20px;
            flex-direction: column;
            text-align: center;
            gap: 16px;
          }

          .nfz-option-icon {
            width: 36px;
            height: 36px;
            align-self: center;
          }

          .nfz-option-title {
            font-size: 15px;
            margin-bottom: 8px;
          }

          .nfz-option-description {
            font-size: 13px;
          }
        }

        /* Extra small phones */
        @media (max-width: 360px) {
          .nfz-section {
            padding: 16px 8px;
          }

          .nfz-title {
            font-size: 20px;
          }

          .nfz-subtitle {
            font-size: 13px;
          }

          .nfz-image {
            height: 220px;
          }

          .nfz-option {
            padding: 16px;
          }

          .nfz-option-title {
            font-size: 14px;
          }

          .nfz-option-description {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
};

export default NFZSection;