import React from 'react';
import './Hero.css';
// व्हिडिओचं नाव engine.mp4 असल्याची खात्री करा
import heroVideo from '../../assets/engine.mp4'; 

function Hero() {
  return (
    <section className="hero" id="home">
      {/* १. बॅकग्राउंड व्हिडिओ */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="hero-video"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* २. व्हिडिओवर काळा ग्रेडियंट (टेक्स्ट वाचता येण्यासाठी) */}
      <div className="hero-overlay"></div>

      {/* ३. मुख्य मजकूर */}
      <div className="hero-content">
        <h1>Complete Car Care & <br/><span>Repair Services</span></h1>
        <p>From routine maintenance to major repairs, we keep your car running smoothly and safely.</p>
        
        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">Book Your Service</a>
          <a href="#services" className="btn-outline">Explore Services</a>
        </div>

        <div className="trust-indicators">
          <div className="indicator"><span>⭐</span> 5/5 Rating</div>
          <div className="indicator"><span>🛠️</span> Expert Mechanics</div>
          <div className="indicator"><span>✅</span> 100% Satisfaction</div>
        </div>
      </div>
    </section>
  );
}
export default Hero;