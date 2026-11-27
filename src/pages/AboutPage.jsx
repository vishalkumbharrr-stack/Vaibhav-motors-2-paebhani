import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import About from '../components/About/About';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-page-wrapper">
      <Navbar />
      <div className="about-page-content">
        <About />
      </div>
      <Footer />
    </div>
  );
}

export default AboutPage;