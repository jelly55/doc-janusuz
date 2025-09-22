import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Overview from './components/Overview';
import About from './components/About';
import LensComparison from './components/Lenscomparison';

import ClinicPartnership from './components/Clinicpartnership';

import NFZSection from './components/NFZSection'; 
import CataractTest from './components/CataractTest';
import ClinicPartnership1 from './components/ClinicPartnership1';
import SocialMediaShowcase from './components/SocialMediaShowcase';
import TestimonialsSection1 from './components/TestimonialsSection1';
import AppointmentBookingPage from './components/AppointmentBookingPage';
import FAQSection from './components/FAQSection';
function App() {
  useEffect(() => {
    // Smooth scroll behavior for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Update document title
    document.title = 'Dr. Janusz Skrzypecki - Specjalista Chirurg Okulisty';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="overview">
          <Overview />
        </section>
        
        <section id="about">
          <About />
        </section>
        
        <section id="lens-comparison">
          <LensComparison />
        </section>
        <section id="CataractTest">
          <CataractTest />
        </section>
        <section id="nfz-section">
          <NFZSection />
        </section>
        <section id="ClinicPartnership1">
          <ClinicPartnership1 />
        </section>
        <section id="clinic-partnership">
          <ClinicPartnership />
        </section>
        <section id="TestimonialsSection1">
          <TestimonialsSection1/>
        </section>
        <section id="AppointmentBookingPage">
          <AppointmentBookingPage/>
        </section>
        <section id='FAQSection'>
          <FAQSection/>
        </section>
        
       
        
        <section id="CataractTest">
          <CataractTest />
        </section>
        
      </main>
      
      <section id="contact">
        <SocialMediaShowcase />
      </section>
      
    </div>
  );
}

export default App;