import React, { useEffect, useState, useRef } from 'react';
import './About.css';
import aboutImg from '../../assets/Garagephoto.webp'; // तुमचा फोटो

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // स्क्रोल केल्यावर ॲनिमेशन सुरू व्हावं म्हणून
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-image">
        <img src={aboutImg} alt="Vaibhav Motors Garage" />
      </div>
      
      <div className="about-content">
        {/* Typewriter Heading (नवीन मजकूर) */}
        <div className={`typewriter ${isVisible ? 'start-typing' : ''}`}>
          <h1>Honest Work. Real Mechanics. Complete Peace of Mind.</h1>
        </div>

        {/* मुख्य परिच्छेद */}
        <p className="about-desc">
          Founded in 2021, Vaibhav Motors was built with one clear promise: to give every car owner a workshop they can genuinely trust. Whether it’s routine servicing, suspension work, or a complex engine repair, our dedicated team treats your car with the same care and honesty we’d expect for our own.
        </p>

        {/* Stats Row (३ स्वच्छ आकडे) */}
        <div className="about-stats">
          <div className="stat-item">
            <h3>Since 2021</h3>
            <p>Trusted Local Workshop</p>
          </div>
          <div className="stat-item">
            <h3>5,000+</h3>
            <p>Cars Serviced & Road-Tested</p>
          </div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Genuine & OEM Parts</p>
          </div>
        </div>

        {/* <button className="btn-primary about-btn">Read Our Story</button> */}
      </div>
    </section>
  );
}

export default About;