import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Services from '../components/Services/Services';
import HowItWorks from '../components/HowItWorks/HowItWorks';
import Packages from '../components/Packages/Packages';
import Reviews from '../components/Reviews/Reviews';
// import Gallery आणि Contact काढून टाकले आहेत
import Footer from '../components/Footer/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp/FloatingWhatsApp';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <HowItWorks />
        <Reviews />
        {/* <Gallery /> आणि <Contact /> इथून काढून टाकले आहेत */}
      </main>
      <Footer />
      {/* <FloatingWhatsApp /> */}
    </div>
  );
}

export default Home;