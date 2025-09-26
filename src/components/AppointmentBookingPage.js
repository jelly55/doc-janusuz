import React, { useEffect } from "react";
import { Star, Calendar, MapPin, Clock } from "lucide-react";

const AppointmentBookingPage = () => {
  useEffect(() => {
    // Load the ZnanyLekarz widget script
    const script = document.createElement('script');
    script.innerHTML = `
      !function($_x,_s,id){
        var js,fjs=$_x.getElementsByTagName(_s)[0];
        if(!$_x.getElementById(id)){
          js = $_x.createElement(_s);
          js.id = id;
          js.src = "//platform.docplanner.com/js/widget.js";
          fjs.parentNode.insertBefore(js,fjs);
        }
      }(document,"script","zl-widget-s");
    `;
    document.body.appendChild(script);

    return () => {
      // Cleanup: remove script when component unmounts
      const existingScript = document.getElementById('zl-widget-s');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <section className="booking-section">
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

      <div className="booking-container">
        {/* Header */}
        <div className="booking-header">
          <div className="booking-badge">
            <Star style={{ width: '16px', height: '16px' }} fill="currentColor" />
            Umów wizytę
          </div>

          <h1 className="booking-title">
            Wybierz dogodny termin i <span style={{ color: '#2563eb' }}>umów wizytę!</span>
          </h1>

          <p className="booking-description">
            W czasie konsultacji wspólnie wybierzemy najlepsze rozwiązanie dla Twoich oczu
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="booking-grid">
          {/* Doctor Info Card */}
          <div className="doctor-info">
            <div className="doctor-card">
              {/* Doctor Profile */}
              <div className="doctor-profile">
                <div className="doctor-avatar">
                  <img 
                    src="/doctor-profile.jpg" 
                    alt="Dr. Janusz Skrzypecki"
                    className="avatar-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="avatar-fallback">
                    JS
                  </div>
                </div>
                
                <div className="doctor-details">
                  <div className="doctor-name-row">
                    <h3 className="doctor-name">
                      dr hab. n. med. Janusz Skrzypecki
                    </h3>
                    <div className="verified-badge">
                      <svg className="verified-icon" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  
                  <p className="doctor-specialty">
                    Ophthalmologist, Pediatric ophthalmologist
                  </p>
                  
                  <div className="doctor-location">
                    <MapPin className="location-icon" />
                    <span className="location-text">Warsaw</span>
                    <span className="addresses-link">6 addresses</span>
                  </div>
                  
                  <p className="doctor-license">Pwz No: 2986 131</p>
                  
                  {/* Rating */}
                  <div className="doctor-rating">
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="star" fill="currentColor" />
                      ))}
                    </div>
                    <span className="opinions-link">361 opinions</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button className="primary-button">
                  <Calendar className="button-icon" />
                  Make an appointment
                </button>
                
                <button className="secondary-button">
                  ➤ Send Message
                </button>
              </div>

              {/* Quick Info */}
              <div className="quick-info">
                <div className="info-item location-info">
                  <div className="info-icon location-icon-bg">
                    <MapPin className="icon" />
                  </div>
                  <div className="info-content">
                    <p className="info-title">Convenient Location</p>
                    <p className="info-subtitle">Multiple addresses in Warsaw</p>
                  </div>
                </div>
                
                <div className="info-item time-info">
                  <div className="info-icon time-icon-bg">
                    <Clock className="icon" />
                  </div>
                  <div className="info-content">
                    <p className="info-title">Fast Appointments</p>
                    <p className="info-subtitle">Usually same-day availability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Widget Container */}
          <div className="booking-widget">
            <div className="widget-card">
              <div className="widget-header">
                <h2 className="widget-title">Make an appointment</h2>
                <p className="widget-subtitle">Select your preferred date and time for the consultation</p>
              </div>
              
              {/* ZnanyLekarz Widget Container */}
              <div id="zl-widget-container" className="widget-container">
                <a 
                  id="zl-url" 
                  className="widget-link" 
                  href="https://www.znanylekarz.pl/janusz-skrzypecki/okulista-okulista-dzieciecy/legionowo" 
                  rel="nofollow" 
                  data-zlw-doctor="janusz-skrzypecki" 
                  data-zlw-type="big_with_calendar" 
                  data-zlw-opinion="false" 
                  data-zlw-hide-branding="true" 
                  data-zlw-saas-only="true" 
                  data-zlw-a11y-title="Widget umówienia wizyty lekarskiej"
                >
                  <div className="widget-placeholder">
                    <Calendar className="placeholder-icon" />
                    <p className="placeholder-title">Book Your Appointment</p>
                    <p className="placeholder-subtitle">Click here to access the booking calendar</p>
                  </div>
                </a>
              </div>

              {/* Placeholder content that will be replaced by the widget */}
              <div className="booking-info">
                <div className="info-header">
                  <div className="info-icon-container">
                    <svg className="info-svg" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="info-header-title">Booking Information</h3>
                </div>
                <ul className="info-list">
                  <li className="info-list-item">
                    <div className="list-bullet"></div>
                    Available appointments update in real-time
                  </li>
                  <li className="info-list-item">
                    <div className="list-bullet"></div>
                    Choose from multiple clinic locations
                  </li>
                  <li className="info-list-item">
                    <div className="list-bullet"></div>
                    Instant confirmation via email and SMS
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .booking-section {
          background-color: white;
          padding: 48px 24px;
          position: relative;
          overflow: hidden;
          min-height: 100vh;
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

        .booking-container {
          width: 100%;
          margin: 0 auto;
          max-width: 1800px;
          position: relative;
          z-index: 10;
        }

        .booking-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .booking-badge {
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

        .booking-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 32px;
          line-height: 1.1;
        }

        .booking-description {
          font-size: 20px;
          color: #4b5563;
          max-width: 1000px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .booking-grid {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: 80px;
          max-width: 1600px;
          margin: 0 auto;
        }

        .doctor-info {
          display: flex;
          flex-direction: column;
        }

        .doctor-card {
          background-color: white;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #dbeafe;
          position: sticky;
          top: 32px;
        }

        .doctor-profile {
          display: flex;
          align-items: flex-start;
          gap: 24px;
          margin-bottom: 32px;
        }

        .doctor-avatar {
          width: 96px;
          height: 96px;
          border-radius: 16px;
          overflow: hidden;
          flex-shrink: 0;
          position: relative;
        }

        .avatar-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-fallback {
          width: 100%;
          height: 100%;
          background-color: #eff6ff;
          display: none;
          align-items: center;
          justify-content: center;
          color: #2563eb;
          font-weight: bold;
          font-size: 24px;
          position: absolute;
          top: 0;
          left: 0;
        }

        .doctor-details {
          flex: 1;
        }

        .doctor-name-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }

        .doctor-name {
          font-size: 24px;
          font-weight: bold;
          color: #111827;
          margin: 0;
        }

        .verified-badge {
          width: 24px;
          height: 24px;
          background-color: #10b981;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .verified-icon {
          width: 16px;
          height: 16px;
          color: white;
        }

        .doctor-specialty {
          color: #4b5563;
          margin-bottom: 8px;
          font-size: 16px;
        }

        .doctor-location {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .location-icon {
          width: 16px;
          height: 16px;
          color: #6b7280;
        }

        .location-text {
          color: #4b5563;
          font-size: 16px;
        }

        .addresses-link {
          color: #2563eb;
          text-decoration: underline;
          cursor: pointer;
          font-size: 16px;
        }

        .doctor-license {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 16px;
        }

        .doctor-rating {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .stars {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .star {
          width: 16px;
          height: 16px;
          color: #fbbf24;
        }

        .opinions-link {
          color: #2563eb;
          text-decoration: underline;
          cursor: pointer;
          font-size: 14px;
        }

        .action-buttons {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .primary-button {
          width: 100%;
          background-color: #2563eb;
          color: white;
          padding: 16px 24px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 16px;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .primary-button:hover {
          background-color: #1d4ed8;
        }

        .secondary-button {
          width: 100%;
          background-color: #f3f4f6;
          color: #374151;
          padding: 16px 24px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 16px;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .secondary-button:hover {
          background-color: #e5e7eb;
        }

        .button-icon {
          width: 20px;
          height: 20px;
        }

        .quick-info {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          border-radius: 8px;
        }

        .location-info {
          background-color: #eff6ff;
        }

        .time-info {
          background-color: #f0fdf4;
        }

        .info-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .location-icon-bg {
          background-color: #2563eb;
        }

        .time-icon-bg {
          background-color: #16a34a;
        }

        .icon {
          width: 16px;
          height: 16px;
          color: white;
        }

        .info-content {
          flex: 1;
        }

        .info-title {
          font-weight: 600;
          color: #374151;
          margin: 0 0 4px 0;
          font-size: 16px;
        }

        .info-subtitle {
          font-size: 14px;
          color: #6b7280;
          margin: 0;
        }

        .booking-widget {
          display: flex;
          flex-direction: column;
        }

        .widget-card {
          background-color: white;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #dbeafe;
          min-height: 600px;
        }

        .widget-header {
          margin-bottom: 24px;
        }

        .widget-title {
          font-size: 24px;
          font-weight: bold;
          color: #111827;
          margin: 0 0 16px 0;
        }

        .widget-subtitle {
          color: #4b5563;
          font-size: 16px;
          margin: 0;
        }

        .widget-container {
          width: 100%;
        }

        .widget-link {
          display: block;
          width: 100%;
          text-align: center;
          padding: 32px;
          color: #2563eb;
          text-decoration: none;
          transition: color 0.2s;
        }

        .widget-link:hover {
          color: #1d4ed8;
        }

        .widget-placeholder {
          text-align: center;
        }

        .placeholder-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto 16px;
          color: #2563eb;
        }

        .placeholder-title {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 8px 0;
          color: #2563eb;
        }

        .placeholder-subtitle {
          color: #4b5563;
          margin: 0;
          font-size: 16px;
        }

        .booking-info {
          margin-top: 32px;
          padding: 24px;
          background-color: #eff6ff;
          border-radius: 8px;
          border: 1px solid #dbeafe;
        }

        .info-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .info-icon-container {
          width: 24px;
          height: 24px;
          background-color: #2563eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .info-svg {
          width: 16px;
          height: 16px;
          color: white;
        }

        .info-header-title {
          font-weight: 600;
          color: #1e40af;
          font-size: 16px;
          margin: 0;
        }

        .info-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .info-list-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #1e40af;
          font-size: 14px;
        }

        .list-bullet {
          width: 8px;
          height: 8px;
          background-color: #2563eb;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Large desktop screens */
        @media (max-width: 1400px) {
          .booking-container {
            max-width: 1200px;
            padding: 0 40px;
          }

          .booking-title {
            font-size: 48px;
          }

          .booking-grid {
            gap: 60px;
          }
        }

        /* Large tablets */
        @media (max-width: 1200px) {
          .booking-title {
            font-size: 44px;
          }

          .booking-description {
            font-size: 18px;
          }

          .doctor-name {
            font-size: 22px;
          }
        }

        /* Tablets */
        @media (max-width: 1024px) {
          .booking-section {
            padding: 32px 20px;
          }

          .booking-header {
            margin-bottom: 48px;
          }

          .booking-title {
            font-size: 38px;
            line-height: 1.2;
          }

          .booking-description {
            font-size: 17px;
          }

          .booking-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            max-width: 800px;
          }

          .doctor-card {
            position: static;
          }

          .doctor-name {
            font-size: 20px;
          }
        }

        /* Small tablets */
        @media (max-width: 768px) {
          .booking-section {
            padding: 24px 16px;
          }

          .booking-header {
            margin-bottom: 40px;
          }

          .booking-title {
            font-size: 32px;
          }

          .booking-description {
            font-size: 16px;
          }

          .doctor-card {
            padding: 24px;
          }

          .widget-card {
            padding: 24px;
          }

          .doctor-profile {
            gap: 16px;
            margin-bottom: 24px;
          }

          .doctor-avatar {
            width: 80px;
            height: 80px;
          }

          .doctor-name {
            font-size: 18px;
          }

          .widget-title {
            font-size: 20px;
          }
        }

        /* Large phones */
        @media (max-width: 640px) {
          .booking-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .booking-description {
            font-size: 15px;
          }

          .doctor-profile {
            flex-direction: column;
            text-align: center;
          }

          .doctor-avatar {
            align-self: center;
          }

          .doctor-name {
            font-size: 16px;
          }

          .placeholder-title {
            font-size: 18px;
          }
        }

        /* Small phones */
        @media (max-width: 480px) {
          .booking-section {
            padding: 20px 12px;
          }

          .booking-header {
            margin-bottom: 32px;
          }

          .booking-title {
            font-size: 24px;
          }

          .booking-description {
            font-size: 14px;
          }

          .booking-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .doctor-card {
            padding: 20px;
          }

          .widget-card {
            padding: 20px;
          }

          .doctor-avatar {
            width: 60px;
            height: 60px;
          }

          .doctor-name {
            font-size: 15px;
          }

          .widget-title {
            font-size: 18px;
          }

          .primary-button {
            padding: 12px 20px;
            font-size: 14px;
          }

          .secondary-button {
            padding: 12px 20px;
            font-size: 14px;
          }

          .placeholder-icon {
            width: 40px;
            height: 40px;
          }

          .placeholder-title {
            font-size: 16px;
          }

          .placeholder-subtitle {
            font-size: 14px;
          }
        }

        /* Extra small phones */
        @media (max-width: 360px) {
          .booking-section {
            padding: 16px 8px;
          }

          .booking-title {
            font-size: 20px;
          }

          .booking-description {
            font-size: 13px;
          }

          .doctor-card {
            padding: 16px;
          }

          .widget-card {
            padding: 16px;
          }

          .doctor-name {
            font-size: 14px;
          }

          .widget-title {
            font-size: 16px;
          }
        }
      `}</style>
    </section>
  );
};

export default AppointmentBookingPage;