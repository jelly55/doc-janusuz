import React, { useState } from 'react';
import { Instagram, Facebook, Youtube, Phone, MapPin, Clock, Users, Heart, MessageCircle, Share, Bookmark, MoreHorizontal, Play, Calendar, Eye } from 'lucide-react';

const SocialMediaShowcase = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section id="social-media" className="social-section">
      
      {/* Animated Background Elements */}
      <div className="background-animations">
        {/* Main floating blobs */}
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="blob blob-4"></div>
        
        {/* Medical themed floating icons */}
        <div className="floating-icon icon-1">
          <Heart style={{ width: '32px', height: '32px', color: '#f472b6' }} />
        </div>
        <div className="floating-icon icon-2">
          <Eye style={{ width: '40px', height: '40px', color: '#2563eb' }} />
        </div>
        <div className="floating-icon icon-3">
          <Users style={{ width: '24px', height: '24px', color: '#6366f1' }} />
        </div>
        <div className="floating-icon icon-4">
          <Instagram style={{ width: '36px', height: '36px', color: '#fb923c' }} />
        </div>
        <div className="floating-icon icon-5">
          <Facebook style={{ width: '28px', height: '28px', color: '#3b82f6' }} />
        </div>
        
        {/* Animated gradient orbs */}
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        
        {/* Geometric shapes */}
        <div className="geometric-shape shape-1"></div>
        <div className="geometric-shape shape-2"></div>
        <div className="geometric-shape shape-3"></div>
        
        {/* Particle effects */}
        <div className="particles">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${8 + (i * 8)}%`,
                top: `${12 + (i * 7)}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${2 + (i * 0.2)}s`
              }}
            />
          ))}
        </div>
        
        {/* Wave animations */}
        <div className="wave-container">
          <div className="wave wave-1"></div>
          <div className="wave wave-2"></div>
        </div>
        
        {/* Social media themed elements */}
        <div className="social-element social-1">
          <div className="social-icon">
            <Heart style={{ width: '12px', height: '12px', color: 'white' }} />
          </div>
        </div>
        <div className="social-element social-2">
          <div className="social-icon-2">
            <MessageCircle style={{ width: '10px', height: '10px', color: 'white' }} />
          </div>
        </div>
        
        {/* Connecting lines animation */}
        <svg className="connecting-lines" viewBox="0 0 1200 800" fill="none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path 
            d="M100,100 Q300,200 500,150 T900,200" 
            stroke="url(#lineGradient)" 
            strokeWidth="2" 
            fill="none"
            className="line-path line-1"
          />
          <path 
            d="M200,300 Q400,150 600,250 T1000,200" 
            stroke="url(#lineGradient)" 
            strokeWidth="1" 
            fill="none"
            className="line-path line-2"
          />
        </svg>
      </div>

      <div className="social-container">
        
        {/* Header */}
        <div className="social-header">
          <div className="social-badge">
            <Users style={{ width: '16px', height: '16px' }} />
            Media społecznościowe
          </div>
          <h1 className="social-title">
            Sprawdź moje <span style={{ color: '#2563eb' }}>media społecznościowe!</span>
          </h1>
          <p className="social-description">
            Śledź najnowsze informacje, porady medyczne i historie pacjentów
          </p>
        </div>

        {/* Social Media Posts Grid */}
        <div className="posts-container">
          <div className="posts-grid">
            
            {/* Instagram Reel */}
            <div className="social-card instagram-card">
              {/* Instagram Header */}
              <div className="card-header">
                <div className="profile-info">
                  <div className="avatar instagram-avatar">
                    <span>JS</span>
                  </div>
                  <div className="profile-details">
                    <div className="username">dr.skrzypecki.chirurg</div>
                    <div className="role">Chirurg</div>
                  </div>
                </div>
                <button className="follow-button">
                  Obserwuj
                </button>
              </div>

              {/* Instagram Video Content */}
              <div className="video-content">
                <div className="video-placeholder">
                  <div className="video-overlay"></div>
                  <div className="video-center">
                    <div className="play-button">
                      <Play style={{ width: '32px', height: '32px', color: 'white', marginLeft: '4px' }} />
                    </div>
                    <h3 className="video-title">Video Instagram Reel</h3>
                    <p className="video-subtitle">Kiedy po operacji można wrócić?</p>
                  </div>
                </div>
              </div>

              {/* Instagram Actions */}
              <div className="card-actions">
                <div className="action-row">
                  <div className="action-buttons">
                    <Heart className="action-icon" />
                    <MessageCircle className="action-icon" />
                    <Share className="action-icon" />
                  </div>
                  <Bookmark className="action-icon" />
                </div>
                
                <div className="action-content">
                  <div className="likes-count">147 polubień</div>
                  <div className="post-text">
                    <span className="username-bold">dr.skrzypecki.chirurg</span>{' '}
                    <span>Kiedy po operacji zaćmy można wrócić do normalnych czynności?</span>
                  </div>
                  <div className="comments-text">Zobacz wszystkie komentarze</div>
                  <div className="post-time">2 DNI TEMU</div>
                </div>
              </div>
            </div>

            {/* Facebook Post */}
            <div className="social-card facebook-card">
              {/* Facebook Header */}
              <div className="card-content">
                <div className="facebook-header">
                  <div className="profile-info">
                    <div className="avatar facebook-avatar">
                      <span>JS</span>
                    </div>
                    <div className="profile-details">
                      <div className="username">Dr Janusz Skrzypecki</div>
                      <div className="post-time-info">
                        <Clock style={{ width: '12px', height: '12px' }} />
                        3 dni temu
                      </div>
                    </div>
                  </div>
                  <MoreHorizontal className="more-icon" />
                </div>

                <p className="facebook-text">
                  Nowoczesna chirurgia zaćmy to bezpieczne rozwiązanie problemów ze wzrokiem. 
                  Dzięki zaawansowanym technologiom zabieg trwa około 15 minut i jest całkowicie bezbolesny. 
                  📍 Warszawa
                </p>
              </div>

              {/* Facebook Image */}
              <div className="facebook-image">
                <div className="image-content">
                  <div className="image-icon">
                    <Eye style={{ width: '24px', height: '24px' }} />
                  </div>
                  <h3 className="image-title">Nowoczesne technologie</h3>
                  <p className="image-subtitle">w chirurgii zaćmy</p>
                </div>
              </div>

              {/* Facebook Actions */}
              <div className="card-actions">
                <div className="facebook-stats">
                  <div className="reactions">
                    <div className="reaction-icons">
                      <div className="reaction-icon like-icon">👍</div>
                      <div className="reaction-icon heart-icon">❤️</div>
                    </div>
                    <span>123</span>
                  </div>
                  <div className="engagement">
                    <span>8 komentarzy</span>
                    <span>12 udostępnień</span>
                  </div>
                </div>

                <div className="facebook-actions">
                  <button className="facebook-action">
                    <Heart style={{ width: '16px', height: '16px' }} />
                    <span>Lubię to</span>
                  </button>
                  <button className="facebook-action">
                    <MessageCircle style={{ width: '16px', height: '16px' }} />
                    <span>Komentuj</span>
                  </button>
                  <button className="facebook-action">
                    <Share style={{ width: '16px', height: '16px' }} />
                    <span>Udostępnij</span>
                  </button>
                </div>
              </div>
            </div>

            {/* LinkedIn Post */}
            <div className="social-card linkedin-card">
              {/* LinkedIn Header */}
              <div className="card-content">
                <div className="linkedin-header">
                  <div className="profile-info">
                    <div className="avatar linkedin-avatar">
                      <span>JS</span>
                    </div>
                    <div className="profile-details">
                      <div className="username">Dr hab. Janusz Skrzypecki</div>
                      <div className="role">Chirurg okulistyczny</div>
                      <div className="post-time-small">3 dni temu</div>
                    </div>
                  </div>
                  <MoreHorizontal className="more-icon" />
                </div>

                <p className="linkedin-text">
                  🔬 AI i Mistrzowie Polski w leczeniu zaćmy<br />
                  Wykorzystanie sztucznej inteligencji w diagnostyce znacznie poprawia precyzję operacji.<br /><br />
                  📱 Nowa technologia IOL<br />
                  📞 Umów wizytę już dziś
                </p>
              </div>

              {/* LinkedIn Image */}
              <div className="linkedin-image">
                <div className="linkedin-overlay"></div>
                <div className="image-content">
                  <div className="linkedin-icon">
                    <div className="ai-emoji">🤖</div>
                  </div>
                  <h3 className="image-title">AI Mistrzowie</h3>
                  <p className="image-subtitle">Polski zespół ekspertów</p>
                  <div className="contact-info">
                    <Phone style={{ width: '12px', height: '12px' }} />
                    <span>Umów wizytę już dziś</span>
                  </div>
                </div>
              </div>

              {/* LinkedIn Actions */}
              <div className="card-actions">
                <div className="linkedin-stats">
                  <div className="reactions">
                    <div className="reaction-icons">
                      <div className="reaction-icon like-icon">👍</div>
                      <div className="reaction-icon idea-icon">💡</div>
                    </div>
                    <span>89 reakcji</span>
                  </div>
                  <div className="engagement">
                    <span>5 komentarzy</span>
                    <span>3 udostępnienia</span>
                  </div>
                </div>

                <div className="linkedin-actions">
                  <button className="linkedin-action">
                    <Heart style={{ width: '16px', height: '16px' }} />
                    <span>Lubię</span>
                  </button>
                  <button className="linkedin-action">
                    <MessageCircle style={{ width: '16px', height: '16px' }} />
                    <span>Komentuj</span>
                  </button>
                  <button className="linkedin-action">
                    <Share style={{ width: '16px', height: '16px' }} />
                    <span>Udostępnij</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Contact Section */}
        <div className="footer-wrapper">
          <div className="footer-container">
            <div className="footer-content">
              <div className="footer-grid">
                
                {/* Brand Section */}
                <div className="brand-section">
                  <div className="brand-info">
                    <div className="brand-logo">
                      <span>L</span>
                    </div>
                    <div className="brand-name">
                      <div>NAME</div>
                    </div>
                  </div>
                  <div className="social-links">
                    <a href="#" className="social-link">
                      <Instagram style={{ width: '20px', height: '20px' }} />
                    </a>
                    <a href="#" className="social-link">
                      <Facebook style={{ width: '20px', height: '20px' }} />
                    </a>
                    <a href="#" className="social-link">
                      <Youtube style={{ width: '20px', height: '20px' }} />
                    </a>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="contact-section">
                  <h3 className="footer-title">Kontakt</h3>
                  <div className="contact-list">
                    <div className="contact-item">
                      <div className="contact-label">Gabinet okulistyczny:</div>
                      <a href="tel:788913014" className="contact-link">788 913 014</a>
                    </div>
                    <div className="contact-item">
                      <div className="contact-label">Rejestracja Mediq (Legionowo):</div>
                      <a href="tel:227742640" className="contact-link">22 774 26 40</a>
                    </div>
                    <div className="contact-item">
                      <div className="contact-label">Rejestracja Klinika Sensor (Warszawa):</div>
                      <a href="tel:227103355" className="contact-link">22 710 33 55</a>
                    </div>
                    <div className="additional-links">
                      <button className="footer-link">O soczewkach</button>
                      <button className="footer-link">Testy</button>
                    </div>
                  </div>
                </div>

                {/* Navigation Menu */}
                <div className="navigation-section">
                  <h3 className="footer-title">Home</h3>
                  <div className="nav-list">
                    <button className="nav-link primary">Start</button>
                    <button className="nav-link">O mnie</button>
                    <button className="nav-link">FAQs</button>
                    <button className="nav-link">Kontakt</button>
                    <button className="nav-link">O soczewkach</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced CSS Animations */}
      <style jsx>{`
        .social-section {
          background: linear-gradient(135deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          padding: 48px 24px;
        }

        .background-animations {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.3;
        }

        /* Floating blobs */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
        }

        .blob-1 {
          top: -80px;
          left: -80px;
          width: 256px;
          height: 256px;
          background: linear-gradient(135deg, #93c5fd 0%, #a5f3fc 100%);
          animation: float-slow 14s ease-in-out infinite;
        }

        .blob-2 {
          bottom: -80px;
          right: -80px;
          width: 320px;
          height: 320px;
          background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
          animation: float-slower 18s ease-in-out infinite;
        }

        .blob-3 {
          top: 33%;
          right: -64px;
          width: 192px;
          height: 192px;
          background: linear-gradient(135deg, #fda4af 0%, #fb7185 100%);
          animation: float-reverse 16s ease-in-out infinite;
        }

        .blob-4 {
          bottom: 25%;
          left: -48px;
          width: 224px;
          height: 224px;
          background: linear-gradient(135deg, #6ee7b7 0%, #34d399 100%);
          animation: float-diagonal 20s ease-in-out infinite;
        }

        /* Floating icons */
        .floating-icon {
          position: absolute;
          opacity: 0.1;
        }

        .icon-1 {
          top: 64px;
          left: 25%;
          animation: float-icons 10s ease-in-out infinite;
        }

        .icon-2 {
          top: 50%;
          right: 25%;
          animation: float-icons-delayed 12s ease-in-out infinite 2s;
        }

        .icon-3 {
          bottom: 33%;
          left: 33%;
          animation: float-icons-slow 14s ease-in-out infinite 1s;
        }

        .icon-4 {
          top: 25%;
          right: 33%;
          animation: float-icons 10s ease-in-out infinite;
        }

        .icon-5 {
          bottom: 50%;
          left: 20%;
          animation: float-icons-delayed 10s ease-in-out infinite 3s;
        }

        /* Gradient orbs */
        .gradient-orb {
          position: absolute;
          border-radius: 50%;
        }

        .orb-1 {
          top: 25%;
          left: 50%;
          width: 96px;
          height: 96px;
          background: linear-gradient(to right, rgba(59, 130, 246, 0.15), transparent);
          animation: pulse-slow 5s ease-in-out infinite;
        }

        .orb-2 {
          bottom: 25%;
          right: 50%;
          width: 80px;
          height: 80px;
          background: linear-gradient(to right, rgba(147, 51, 234, 0.15), transparent);
          animation: pulse-slower 7s ease-in-out infinite;
        }

        .orb-3 {
          top: 33%;
          left: 16%;
          width: 64px;
          height: 64px;
          background: linear-gradient(to right, rgba(6, 182, 212, 0.2), transparent);
          animation: pulse-fast 3s ease-in-out infinite;
        }

        /* Geometric shapes */
        .geometric-shape {
          position: absolute;
        }

        .shape-1 {
          top: 33%;
          left: 20%;
          width: 48px;
          height: 48px;
          transform: rotate(45deg);
          background: linear-gradient(135deg, rgba(147, 197, 253, 0.1), rgba(6, 182, 212, 0.08));
          animation: spin-slow 12s linear infinite;
        }

        .shape-2 {
          bottom: 50%;
          right: 20%;
          width: 32px;
          height: 32px;
          transform: rotate(12deg);
          background: linear-gradient(135deg, rgba(167, 139, 250, 0.1), rgba(196, 181, 253, 0.08));
          animation: bounce-slow 4s ease-in-out infinite;
        }

        .shape-3 {
          top: 66%;
          left: 25%;
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, rgba(110, 231, 183, 0.1), rgba(52, 211, 153, 0.08));
          animation: wiggle 6s ease-in-out infinite;
        }

        /* Particles */
        .particles {
          position: absolute;
          inset: 0;
        }

        .particle {
          position: absolute;
          width: 6px;
          height: 6px;
          background-color: rgba(59, 130, 246, 0.2);
          border-radius: 50%;
          animation: twinkle 3s ease-in-out infinite;
        }

        /* Wave container */
        .wave-container {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 96px;
        }

        .wave-1 {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 48px;
          background: linear-gradient(to right, rgba(59, 130, 246, 0.1), rgba(167, 139, 250, 0.15), rgba(147, 51, 234, 0.1));
          animation: wave 10s linear infinite;
          opacity: 0.2;
        }

        .wave-2 {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 32px;
          background: linear-gradient(to right, rgba(6, 182, 212, 0.08), rgba(59, 130, 246, 0.1), rgba(167, 139, 250, 0.08));
          animation: wave-delayed 12s linear infinite 2s;
          opacity: 0.15;
        }

        /* Social elements */
        .social-element {
          position: absolute;
          opacity: 0.08;
        }

        .social-1 {
          top: 20%;
          right: 16%;
          animation: social-bounce 8s ease-in-out infinite;
        }

        .social-icon {
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #f472b6, #fb923c);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .social-2 {
          bottom: 20%;
          left: 14%;
          animation: social-bounce-delayed 10s ease-in-out infinite 3s;
        }

        .social-icon-2 {
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Connecting lines */
        .connecting-lines {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0.03;
        }

        .line-path {
          stroke-dasharray: 1000;
        }

        .line-1 {
          animation: draw-line 15s ease-in-out infinite;
        }

        .line-2 {
          animation: draw-line-delayed 18s ease-in-out infinite 5s;
        }

        /* Main container */
        .social-container {
          margin: 0 auto;
          max-width: 1800px;
          position: relative;
          z-index: 10;
        }

        .social-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .social-badge {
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

        .social-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 32px;
          line-height: 1.1;
        }

        .social-description {
          font-size: 20px;
          color: #4b5563;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .posts-container {
          max-width: 1200px;
          margin: 0 auto 80px;
        }

        .posts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
        }

        .social-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          overflow: hidden;
          border: 1px solid #dbeafe;
          transition: all 0.4s ease;
        }

        .social-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          backdrop-filter: blur(15px);
          background: rgba(255, 255, 255, 0.9);
        }

        /* Card headers */
        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
        }

        .profile-info {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 12px;
        }

        .instagram-avatar {
          background: linear-gradient(135deg, #fb923c, #f472b6);
        }

        .facebook-avatar {
          background-color: #1d4ed8;
        }

        .linkedin-avatar {
          background-color: #1e40af;
        }

        .profile-details {
          display: flex;
          flex-direction: column;
        }

        .username {
          font-weight: 600;
          font-size: 12px;
          color: #111827;
        }

        .role {
          font-size: 12px;
          color: #6b7280;
        }

        .follow-button {
          background-color: #2563eb;
          color: white;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .follow-button:hover {
          background-color: #1d4ed8;
        }

        /* Video content */
        .video-content {
          position: relative;
          background-color: black;
          aspect-ratio: 9/16;
          max-height: 320px;
          overflow: hidden;
        }

        .video-placeholder {
          position: relative;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #374151, #1f2937);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .video-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.5);
        }

        .video-center {
          position: relative;
          text-align: center;
          color: white;
        }

        .play-button {
          width: 64px;
          height: 64px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .video-title {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .video-subtitle {
          font-size: 12px;
          opacity: 0.8;
        }

        /* Card content */
        .card-content {
          padding: 12px;
        }

        .facebook-header,
        .linkedin-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .more-icon {
          width: 16px;
          height: 16px;
          color: #6b7280;
        }

        .post-time-info {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #6b7280;
        }

        .post-time-small {
          font-size: 12px;
          color: #6b7280;
        }

        .facebook-text,
        .linkedin-text {
          color: #374151;
          font-size: 12px;
          line-height: 1.5;
          margin-bottom: 12px;
          white-space: pre-line;
        }

        /* Image content */
        .facebook-image {
          position: relative;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          height: 192px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .linkedin-image {
          position: relative;
          background: linear-gradient(135deg, #fb923c, #dc2626);
          height: 192px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .linkedin-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(251, 146, 60, 0.8), rgba(220, 38, 38, 0.8));
        }

        .image-content {
          position: relative;
          text-align: center;
          color: white;
        }

        .image-icon {
          width: 48px;
          height: 48px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
        }

        .linkedin-icon {
          width: 64px;
          height: 64px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
        }

        .ai-emoji {
          font-size: 20px;
        }

        .image-title {
          font-size: 14px;
          font-weight: bold;
          margin-bottom: 4px;
        }

        .image-subtitle {
          font-size: 12px;
          opacity: 0.9;
        }

        .contact-info {
          margin-top: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 12px;
        }

        /* Card actions */
        .card-actions {
          padding: 12px;
        }

        .action-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .action-buttons {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .action-icon {
          width: 20px;
          height: 20px;
          color: #4b5563;
          cursor: pointer;
          transition: color 0.2s;
        }

        .action-icon:hover {
          color: #111827;
        }

        .action-content {
          font-size: 12px;
        }

        .likes-count {
          font-weight: 600;
          color: #111827;
          margin-bottom: 4px;
        }

        .post-text {
          color: #111827;
        }

        .username-bold {
          font-weight: 600;
        }

        .comments-text {
          color: #6b7280;
          font-size: 12px;
          margin-top: 4px;
        }

        .post-time {
          color: #9ca3af;
          font-size: 12px;
          margin-top: 4px;
        }

        /* Social platform specific actions */
        .facebook-stats,
        .linkedin-stats {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 8px;
        }

        .reactions {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .reaction-icons {
          display: flex;
          margin-right: -4px;
        }

        .reaction-icon {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 8px;
        }

        .like-icon {
          background-color: #3b82f6;
        }

        .heart-icon {
          background-color: #dc2626;
        }

        .idea-icon {
          background-color: #10b981;
        }

        .engagement {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .facebook-actions,
        .linkedin-actions {
          border-top: 1px solid #e5e7eb;
          padding-top: 8px;
          display: flex;
          align-items: center;
          justify-content: space-around;
          color: #4b5563;
        }

        .facebook-action,
        .linkedin-action {
          display: flex;
          align-items: center;
          gap: 4px;
          background: none;
          border: none;
          color: #4b5563;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          transition: background-color 0.2s;
          font-size: 12px;
          font-weight: 500;
        }

        .facebook-action:hover,
        .linkedin-action:hover {
          background-color: #f9fafb;
        }

        /* Footer */
        .footer-wrapper {
          width: calc(100% + 48px);
          margin-left: -24px;
        }

        .footer-container {
          background: linear-gradient(to right, #1e3a8a, #1e40af, #3730a3);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          border-radius: 16px;
          margin: 0 16px;
        }
           /* Desktop only - wider footer */
        @media (min-width: 1024px) {
          .footer-wrapper {
            width: calc(100vw - 48px);
            margin-left: calc(-50vw + 50% + 24px);
          }
          
          .footer-container {
            margin: 0;
            max-width: none;
          }
        }

        .footer-content {
          padding: 48px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 32px;
        }

        .brand-section {
          text-align: center;
        }

        .brand-info {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .brand-logo {
          width: 48px;
          height: 48px;
          background-color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1e40af;
          font-weight: bold;
          font-size: 18px;
        }

        .brand-name {
          text-align: left;
          color: white;
          font-weight: bold;
          font-size: 18px;
        }

        .social-links {
          display: flex;
          gap: 12px;
          justify-content: center;
        }

        .social-link {
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: all 0.2s;
        }

        .social-link:hover {
          background-color: rgba(255, 255, 255, 0.25);
          transform: scale(1.1);
        }

        .contact-section,
        .navigation-section {
          color: white;
        }

        .footer-title {
          font-weight: bold;
          font-size: 18px;
          margin-bottom: 16px;
          color: white;
        }

        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .contact-item {
          display: flex;
          flex-direction: column;
        }

        .contact-label {
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          margin-bottom: 4px;
        }

        .contact-link {
          color: white;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s;
        }

        .contact-link:hover {
          color: #93c5fd;
        }

        .additional-links {
          padding-top: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .footer-link {
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          transition: color 0.2s;
          padding: 0;
        }

        .footer-link:hover {
          color: white;
        }

        .nav-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-link {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.8);
          text-align: left;
          cursor: pointer;
          transition: color 0.2s;
          font-weight: 500;
          padding: 0;
        }

        .nav-link:hover {
          color: #93c5fd;
        }

        .nav-link.primary {
          color: white;
          font-weight: bold;
        }

        /* Animations */
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-12px) translateX(8px) scale(1.03); }
          66% { transform: translateY(-4px) translateX(-6px) scale(0.98); }
        }

        @keyframes float-slower {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(16px) translateX(-10px) rotate(2deg); }
        }

        @keyframes float-reverse {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(-20px) translateX(12px) rotate(-3deg); }
        }

        @keyframes float-diagonal {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          25% { transform: translateY(-8px) translateX(-8px) scale(1.02); }
          75% { transform: translateY(8px) translateX(8px) scale(0.98); }
        }

        @keyframes float-icons {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          50% { transform: translateY(-10px) scale(1.1) rotate(3deg); }
        }

        @keyframes float-icons-delayed {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          50% { transform: translateY(-8px) scale(1.05) rotate(-2deg); }
        }

        @keyframes float-icons-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-6px) scale(1.08); }
        }

        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }

        @keyframes pulse-slower {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0.7; }
        }

        @keyframes pulse-fast {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.9; }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-8px) rotate(15deg); }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg) scale(1); }
          25% { transform: rotate(3deg) scale(1.05); }
          75% { transform: rotate(-2deg) scale(0.95); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          25% { opacity: 0.8; transform: scale(1.3); }
          50% { opacity: 1; transform: scale(1.5); }
          75% { opacity: 0.6; transform: scale(1.2); }
        }

        @keyframes wave {
          0% { transform: translateX(-100%) skewX(-5deg); }
          100% { transform: translateX(100%) skewX(-5deg); }
        }

        @keyframes wave-delayed {
          0% { transform: translateX(-100%) skewX(3deg); }
          100% { transform: translateX(100%) skewX(3deg); }
        }

        @keyframes social-bounce {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-12px) rotate(5deg) scale(1.1); }
        }

        @keyframes social-bounce-delayed {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-8px) rotate(-3deg) scale(1.05); }
        }

        @keyframes draw-line {
          0% { stroke-dasharray: 0 1000; }
          100% { stroke-dasharray: 1000 0; }
        }

        @keyframes draw-line-delayed {
          0% { stroke-dasharray: 0 800; }
          100% { stroke-dasharray: 800 0; }
        }

        /* Large desktop screens */
        @media (max-width: 1400px) {
          .social-container {
            max-width: 1600px;
            padding: 0 40px;
          }

          .social-title {
            font-size: 48px;
          }
        }

        /* Large tablets */
        @media (max-width: 1200px) {
          .social-title {
            font-size: 44px;
          }

          .social-description {
            font-size: 18px;
          }
        }

        /* Tablets */
        @media (max-width: 1024px) {
          .social-section {
            padding: 32px 20px;
          }

          .social-header {
            margin-bottom: 48px;
          }

          .social-title {
            font-size: 38px;
            line-height: 1.2;
          }

          .social-description {
            font-size: 17px;
          }

          .posts-grid {
            grid-template-columns: 1fr;
            max-width: 400px;
            margin: 0 auto;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 24px;
            text-align: center;
          }

          .brand-section {
            order: 1;
          }

          .contact-section {
            order: 2;
          }

          .navigation-section {
            order: 3;
          }
        }

        /* Small tablets */
        @media (max-width: 768px) {
          .social-section {
            padding: 24px 16px;
          }

          .social-header {
            margin-bottom: 40px;
          }

          .social-title {
            font-size: 32px;
          }

          .social-description {
            font-size: 16px;
          }

          .footer-content {
            padding: 32px;
          }
        }

        /* Large phones */
        @media (max-width: 640px) {
          .social-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .social-description {
            font-size: 15px;
          }

          .footer-content {
            padding: 24px;
          }
        }

        /* Small phones */
        @media (max-width: 480px) {
          .social-section {
            padding: 20px 12px;
          }

          .social-header {
            margin-bottom: 32px;
          }

          .social-title {
            font-size: 24px;
          }

          .social-description {
            font-size: 14px;
          }

          .social-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .footer-wrapper {
            width: calc(100% + 24px);
            margin-left: -12px;
          }

          .footer-container {
            margin: 0 8px;
          }

          .footer-content {
            padding: 20px;
          }
        }

        /* Extra small phones */
        @media (max-width: 360px) {
          .social-section {
            padding: 16px 8px;
          }

          .social-title {
            font-size: 20px;
          }

          .social-description {
            font-size: 13px;
          }

          .footer-content {
            padding: 16px;
          }
        }
      `}</style>
    </section>
  );
};

export default SocialMediaShowcase;