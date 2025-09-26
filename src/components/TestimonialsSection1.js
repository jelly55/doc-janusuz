import React from "react";
import { Star, MessageSquare } from "lucide-react";

const TestimonialsSection1 = () => {
  const testimonials = [
    {
      text: "Lekarz od razu wzbudza zaufanie, skrupulatnie wszystko wyjaśnia, bardzo komunikatywny i uprzejmy. Po mojej wizycie już zyskuje kolejnego pacjenta, właśnie umówiłam męża na konsultację u p. doktora. Czekam na efekty leczenia.",
      author: "Maria D.",
      initial: "M"
    },
    {
      text: "Profesjonalizm, miła atmosfera, wyczerpujące informacje",
      author: "Katarzyna",
      initial: "K"
    },
    {
      text: "Oby więcej tak zaangażowanych lekarzy, bardzo polecam!",
      author: "Ewa",
      initial: "E"
    },
    {
      text: "Zaangażowany, sprawny i inteligentny lekarz. Bardzo polecam.",
      author: "RK",
      initial: "R"
    }
  ];

  return (
    <section id="testimonials-booking" className="testimonials-section">
      {/* Background decorative elements */}
      <div className="background-pattern">
        <svg className="pattern-svg" viewBox="0 0 1200 800" fill="none">
          <g opacity="0.3">
            {[...Array(25)].map((_, i) => (
              <circle
                key={i}
                cx={(i * 137) % 1200}
                cy={((i * 271) % 800)}
                r="3"
                fill="#2563eb"
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="testimonials-container">
        {/* Header */}
        <div className="testimonials-header">
          <div className="testimonials-badge">
            <Star style={{ width: '16px', height: '16px' }} fill="currentColor" />
            Opinie pacjentów
          </div>

          <h2 className="testimonials-title">
            Co mówią o mnie <span style={{ color: '#2563eb' }}>pacjenci?</span>
          </h2>

          <p className="testimonials-description">
            Zaufanie to bardzo ważny czynnik w wyborze chirurga zaćmy! Sprawdź opinie innych.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card"
            >
              {/* Quote icon */}
              <div className="testimonial-icon">
                <svg
                  className="quote-icon"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                </svg>
              </div>

              {/* Testimonial text */}
              <p className="testimonial-text">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.initial}
                </div>
                <span className="author-name">
                  ~ {testimonial.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .testimonials-section {
          background-color: white;
          padding: 48px 24px;
          position: relative;
          overflow: hidden;
        }

        .background-pattern {
          pointer-events: none;
          position: absolute;
          inset: 0;
          opacity: 0.05;
        }

        .pattern-svg {
          width: 100%;
          height: 100%;
        }

        .testimonials-container {
          width: 100%;
          margin: 0 auto;
          max-width: 1800px;
          position: relative;
          z-index: 10;
        }

        .testimonials-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .testimonials-badge {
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

        .testimonials-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 32px;
          line-height: 1.1;
        }

        .testimonials-description {
          font-size: 20px;
          color: #4b5563;
          max-width: 1000px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          max-width: 1600px;
          margin: 0 auto;
        }

        .testimonial-card {
          background-color: white;
          border-radius: 16px;
          padding: 48px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #dbeafe;
          position: relative;
          transition: all 0.2s;
        }

        .testimonial-card:hover {
          border-color: #2563eb;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .testimonial-icon {
          margin-bottom: 32px;
        }

        .quote-icon {
          width: 40px;
          height: 40px;
          color: #2563eb;
        }

        .testimonial-text {
          color: #374151;
          font-size: 18px;
          line-height: 1.6;
          margin-bottom: 32px;
          margin: 0 0 32px 0;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .author-avatar {
          width: 48px;
          height: 48px;
          background-color: #2563eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 18px;
        }

        .author-name {
          color: #4b5563;
          font-weight: 500;
          font-size: 18px;
        }

        /* Large desktop screens */
        @media (max-width: 1400px) {
          .testimonials-container {
            max-width: 1200px;
            padding: 0 40px;
          }

          .testimonials-title {
            font-size: 48px;
          }

          .testimonials-grid {
            max-width: 1200px;
            gap: 40px;
          }
        }

        /* Large tablets */
        @media (max-width: 1200px) {
          .testimonials-title {
            font-size: 44px;
          }

          .testimonials-description {
            font-size: 18px;
          }

          .testimonial-text {
            font-size: 17px;
          }

          .author-name {
            font-size: 16px;
          }
        }

        /* Tablets */
        @media (max-width: 1024px) {
          .testimonials-section {
            padding: 32px 20px;
          }

          .testimonials-header {
            margin-bottom: 48px;
          }

          .testimonials-title {
            font-size: 38px;
            line-height: 1.2;
          }

          .testimonials-description {
            font-size: 17px;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 32px;
            max-width: 800px;
          }

          .testimonial-card {
            padding: 40px;
          }

          .testimonial-text {
            font-size: 16px;
          }
        }

        /* Small tablets */
        @media (max-width: 768px) {
          .testimonials-section {
            padding: 24px 16px;
          }

          .testimonials-header {
            margin-bottom: 40px;
          }

          .testimonials-title {
            font-size: 32px;
          }

          .testimonials-description {
            font-size: 16px;
          }

          .testimonial-card {
            padding: 32px;
          }

          .testimonial-icon {
            margin-bottom: 24px;
          }

          .quote-icon {
            width: 32px;
            height: 32px;
          }

          .testimonial-text {
            font-size: 15px;
            margin-bottom: 24px;
          }

          .author-avatar {
            width: 40px;
            height: 40px;
            font-size: 16px;
          }

          .author-name {
            font-size: 15px;
          }
        }

        /* Large phones */
        @media (max-width: 640px) {
          .testimonials-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .testimonials-description {
            font-size: 15px;
          }

          .testimonial-text {
            font-size: 14px;
          }

          .author-name {
            font-size: 14px;
          }
        }

        /* Small phones */
        @media (max-width: 480px) {
          .testimonials-section {
            padding: 20px 12px;
          }

          .testimonials-header {
            margin-bottom: 32px;
          }

          .testimonials-title {
            font-size: 24px;
          }

          .testimonials-description {
            font-size: 14px;
          }

          .testimonials-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .testimonials-grid {
            gap: 24px;
          }

          .testimonial-card {
            padding: 24px;
          }

          .testimonial-icon {
            margin-bottom: 20px;
          }

          .quote-icon {
            width: 28px;
            height: 28px;
          }

          .testimonial-text {
            font-size: 13px;
            margin-bottom: 20px;
          }

          .testimonial-author {
            gap: 12px;
          }

          .author-avatar {
            width: 36px;
            height: 36px;
            font-size: 14px;
          }

          .author-name {
            font-size: 13px;
          }
        }

        /* Extra small phones */
        @media (max-width: 360px) {
          .testimonials-section {
            padding: 16px 8px;
          }

          .testimonials-title {
            font-size: 20px;
          }

          .testimonials-description {
            font-size: 13px;
          }

          .testimonial-card {
            padding: 20px;
          }

          .testimonial-text {
            font-size: 12px;
          }

          .author-name {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection1;