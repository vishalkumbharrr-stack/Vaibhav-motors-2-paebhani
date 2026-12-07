import React from 'react';
import { Link } from 'react-router-dom'; // ⬅️ ही लाईन सर्वात महत्त्वाची आहे
import './Hero.css';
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
        preload="none" // ⬅️ हे ॲड करा
        poster="/logo.png" // ⬅️ कोणताही फोटो द्या
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* २. व्हिडिओवर काळा ग्रेडियंट */}
      <div className="hero-overlay"></div>

      {/* ३. मुख्य मजकूर */}
      <div className="hero-content">
        <h1>Complete Car Care & <br/><span>Repair Services</span></h1>
        <p>From routine maintenance to major repairs, we keep your car running smoothly and safely.</p>
        
        <div className="hero-buttons">
          {/* ⬇️ इथे <a> ऐवजी <Link> वापरला आहे जेणेकरून ते कॉन्टॅक्ट पेजवर जाईल ⬇️ */}
          <Link to="/contact" className="btn-primary">Book Your Service</Link>
          
          {/* Explore Services साठी (हे होम पेजवरच खाली स्क्रोल करेल) */}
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