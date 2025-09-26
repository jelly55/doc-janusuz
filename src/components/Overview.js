import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Shield, Eye, Award, Zap, Users, Volume2, VolumeX, Maximize } from 'lucide-react';

const Overview = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [achievementsVisible, setAchievementsVisible] = useState(false);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stagger achievements animation
          setTimeout(() => setAchievementsVisible(true), 600);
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

  const achievements = [
    {
      icon: Shield,
      title: "Ponad 1000 operacji zakończonych sukcesem",
      description: "",
      color: "#eff6ff"
    },
    {
      icon: Eye,
      title: "Najnowsze soczewki wewnątrzgałkowe",
      description: "",
      color: "#eff6ff"
    },
    {
      icon: Award,
      title: "Operacja w ramach NFZ lub prywatnie",
      description: "",
      color: "#eff6ff"
    },
    {
      icon: Users,
      title: "Maksymalna dbałość o wynik i komfort pacjenta",
      description: "",
      color: "#eff6ff"
    },
    {
      icon: Zap,
      title: "Najnowszy sprzęt i technologia",
      description: "",
      color: "#eff6ff"
    }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      if (href === '#testimonials-booking') {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section ref={sectionRef} className="overview-section">
      <div className="overview-container">
        {/* Header Section */}
        <div className={`overview-header ${isVisible ? 'animate-fade-in' : ''}`}>
          <div 
            className={`overview-badge ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.2s' }}
          >
            <span>🩺</span>
            Dlaczego ja?
          </div>
          
          <h2 
            className={`overview-title ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.4s' }}
          >
            dr hab. n. med. <span style={{ color: '#2563eb' }}>Janusz Skrzypecki</span>
          </h2>
          
          <p 
            className={`overview-subtitle ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.6s' }}
          >
            Dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
          </p>
          
          <p 
            className={`overview-quote ${isVisible ? 'animate-slide-up' : ''}`}
            style={{ animationDelay: '0.8s' }}
          >
            Precyzja nie jest celem, jest punktem wyjścia
          </p>
        </div>

        <div className="overview-grid">
          {/* Left side - Video Player */}
          <div className={`video-section ${isVisible ? 'animate-slide-in-left' : ''}`} style={{ animationDelay: '1s' }}>
            <div className="video-container">
              {/* Instagram Reel Embed */}
              <iframe
                ref={videoRef}
                src="https://www.instagram.com/reel/DNvNqpO0DIt/embed"
                className="video-iframe"
                frameBorder="0"
                scrolling="no"
                allowtransparency="true"
                allow="encrypted-media"
              />
              
              {/* Play button overlay */}
              <div className="video-overlay">
                <Play style={{ width: '16px', height: '16px' }} />
                Play
              </div>
            </div>

            {/* Testimonial text */}
            <div className={`testimonial-text ${isVisible ? 'animate-fade-in' : ''}`} style={{ animationDelay: '1.4s' }}>
              Testimonial in text goes here. Testimonial in text goes here.
            </div>

            {/* User info */}
            <div className={`user-info ${isVisible ? 'animate-fade-in' : ''}`} style={{ animationDelay: '1.6s' }}>
              <div className="user-avatar">
                <img 
                  src="https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=50"
                  alt="User"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <span className="user-email">
                umor@meetgoldlux.com
              </span>
            </div>
          </div>

          {/* Right side - Achievements */}
          <div className="achievements-section">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className={`achievement-item ${achievementsVisible ? 'animate-slide-in-right' : ''}`}
                style={{ animationDelay: `${1.2 + (index * 0.15)}s` }}
              >
                <div 
                  className="achievement-icon"
                  style={{ backgroundColor: achievement.color }}
                >
                  <achievement.icon style={{ 
                    width: '24px', 
                    height: '24px', 
                    color: '#2563eb' 
                  }} />
                </div>
                
                <div>
                  <h3 className="achievement-title">
                    {achievement.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Enhanced Keyframe Animations */
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes pulseIcon {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        
        /* Animation Classes */
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
          opacity: 0;
        }
        
        /* Enhanced Interactive Elements */
        .overview-section {
          padding: 48px 24px;
          background-color: #ffffff;
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        
        .overview-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.02) 0%, transparent 50%);
          z-index: 1;
        }
        
        .overview-container {
          max-width: 1800px;
          margin: 0 auto;
          width: 100%;
          position: relative;
          z-index: 2;
        }
        
        .overview-header {
          text-align: center;
          margin-bottom: 80px;
        }
        
        .overview-badge {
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
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .overview-badge::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.6s;
        }
        
        .overview-badge:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
        }
        
        .overview-badge:hover::before {
          left: 100%;
        }
        
        .overview-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 24px;
          line-height: 1.1;
          margin: 0 0 24px 0;
          background: linear-gradient(135deg, #111827 0%, #374151 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .overview-subtitle {
          font-size: 20px;
          color: #4b5563;
          margin-bottom: 16px;
          margin: 0 0 16px 0;
          line-height: 1.6;
        }
        
        .overview-quote {
          font-size: 18px;
          color: #6b7280;
          font-style: italic;
          margin: 0;
          font-weight: 500;
          position: relative;
        }
        
        .overview-quote::before,
        .overview-quote::after {
          content: '"';
          color: #2563eb;
          font-size: 24px;
          font-weight: bold;
        }
        
        .overview-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        
        .video-section {
          width: 100%;
        }
        
        .video-container {
          position: relative;
          background-color: #3b82f6;
          border-radius: 16px;
          overflow: hidden;
          aspect-ratio: 16/20;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        
        .video-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 2;
        }
        
        .video-container:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        
        .video-container:hover::before {
          opacity: 1;
        }
        
        .video-iframe {
          width: 100%;
          height: 100%;
          position: absolute;
          top: 0;
          left: 0;
          transition: transform 0.3s ease;
        }
        
        .video-container:hover .video-iframe {
          transform: scale(1.05);
        }
        
        .video-overlay {
          position: absolute;
          bottom: 20px;
          left: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: white;
          font-size: 14px;
          font-weight: 500;
          z-index: 3;
          padding: 8px 12px;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
          backdrop-filter: blur(4px);
          transition: all 0.3s ease;
        }
        
        .video-container:hover .video-overlay {
          background: rgba(37, 99, 235, 0.8);
          transform: scale(1.05);
        }
        
        .testimonial-text {
          margin-top: 24px;
          font-size: 16px;
          color: #4b5563;
          line-height: 1.6;
          padding: 20px;
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          border-radius: 12px;
          border-left: 4px solid #2563eb;
          transition: all 0.3s ease;
        }
        
        .testimonial-text:hover {
          transform: translateX(4px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.1);
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 16px;
          padding: 12px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }
        
        .user-info:hover {
          background-color: #f8fafc;
          transform: translateX(4px);
        }
        
        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #e5e7eb;
          overflow: hidden;
          transition: transform 0.3s ease;
          position: relative;
        }
        
        .user-avatar::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.3) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .user-info:hover .user-avatar {
          transform: scale(1.1);
        }
        
        .user-info:hover .user-avatar::after {
          opacity: 1;
        }
        
        .user-email {
          font-size: 14px;
          color: #374151;
          font-weight: 500;
        }
        
        .achievements-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        
        .achievement-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 24px;
          background-color: #f8fafc;
          border-radius: 16px;
          border: 1px solid #dbeafe;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }
        
        .achievement-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.05), transparent);
          transition: left 0.6s ease;
        }
        
        .achievement-item:hover {
          border-color: #2563eb;
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.15);
          transform: translateY(-4px) scale(1.02);
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
        }
        
        .achievement-item:hover::before {
          left: 100%;
        }
        
        .achievement-item:hover .achievement-icon {
          animation: pulseIcon 0.6s ease-in-out;
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%) !important;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
        }
        
        .achievement-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .achievement-title {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin: 0;
          line-height: 1.4;
          transition: color 0.3s ease;
        }
        
        .achievement-item:hover .achievement-title {
          color: #2563eb;
        }
        
        /* Responsive Design */
        @media (max-width: 1400px) {
          .overview-container {
            max-width: 1200px;
            padding: 0 40px;
          }
          
          .overview-grid {
            gap: 60px;
          }
          
          .overview-title {
            font-size: 48px;
          }
        }
        
        @media (max-width: 1200px) {
          .overview-title {
            font-size: 44px;
          }
          
          .overview-subtitle {
            font-size: 18px;
          }
          
          .achievement-title {
            font-size: 16px;
          }
        }
        
        @media (max-width: 1024px) {
          .overview-section {
            padding: 32px 20px;
          }
          
          .overview-header {
            margin-bottom: 48px;
          }
          
          .overview-title {
            font-size: 38px;
            line-height: 1.2;
          }
          
          .overview-subtitle {
            font-size: 17px;
          }
          
          .overview-quote {
            font-size: 16px;
          }
          
          .overview-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .video-container {
            aspect-ratio: 16/18;
          }
          
          .achievement-item {
            padding: 20px;
          }
          
          /* Reduce animation intensity on tablets */
          .video-container:hover {
            transform: translateY(-4px) scale(1.01);
          }
          
          .achievement-item:hover {
            transform: translateY(-2px) scale(1.01);
          }
        }
        
        @media (max-width: 768px) {
          .overview-section {
            padding: 24px 16px;
          }
          
          .overview-header {
            margin-bottom: 40px;
          }
          
          .overview-title {
            font-size: 32px;
          }
          
          .overview-subtitle {
            font-size: 16px;
          }
          
          .overview-quote {
            font-size: 15px;
          }
          
          .achievement-item {
            padding: 16px;
            gap: 12px;
          }
          
          .achievement-icon {
            width: 40px;
            height: 40px;
          }
          
          .achievement-title {
            font-size: 15px;
          }
          
          .testimonial-text {
            font-size: 15px;
            margin-top: 16px;
            padding: 16px;
          }
        }
        
        @media (max-width: 640px) {
          .overview-title {
            font-size: 28px;
            line-height: 1.3;
          }
          
          .overview-subtitle {
            font-size: 15px;
          }
          
          .overview-quote {
            font-size: 14px;
          }
          
          .achievement-title {
            font-size: 14px;
          }
          
          .testimonial-text {
            font-size: 14px;
          }
          
          .user-email {
            font-size: 13px;
          }
        }
        
        @media (max-width: 480px) {
          .overview-section {
            padding: 20px 12px;
          }
          
          .overview-header {
            margin-bottom: 32px;
          }
          
          .overview-title {
            font-size: 24px;
          }
          
          .overview-subtitle {
            font-size: 14px;
          }
          
          .overview-quote {
            font-size: 13px;
          }
          
          .overview-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }
          
          .video-container {
            border-radius: 12px;
          }
          
          .achievement-item {
            padding: 12px;
            gap: 10px;
          }
          
          .achievement-icon {
            width: 36px;
            height: 36px;
          }
          
          .achievement-title {
            font-size: 13px;
          }
          
          .testimonial-text {
            font-size: 13px;
            margin-top: 12px;
            padding: 12px;
          }
          
          .user-email {
            font-size: 12px;
          }
        }
        
        @media (max-width: 360px) {
          .overview-section {
            padding: 16px 8px;
          }
          
          .overview-title {
            font-size: 20px;
          }
          
          .overview-subtitle {
            font-size: 13px;
          }
          
          .overview-quote {
            font-size: 12px;
          }
          
          .achievement-item {
            padding: 10px;
          }
          
          .achievement-icon {
            width: 32px;
            height: 32px;
          }
          
          .achievement-title {
            font-size: 12px;
          }
        }
        
        /* Accessibility - Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .animate-slide-up,
          .animate-slide-in-left,
          .animate-slide-in-right,
          .animate-fade-in,
          .animate-scale-in {
            animation: none;
            opacity: 1;
            transform: none;
          }
          
          .video-container:hover,
          .achievement-item:hover,
          .testimonial-text:hover,
          .user-info:hover {
            transform: none;
          }
          
          .achievement-icon {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Overview;