import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Contact from '../components/Contact/Contact';
import './ContactPage.css';

function ContactPage() {
  return (
    <div className="contact-page-wrapper">
      <Navbar />
      <div className="contact-page-content">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default ContactPage;