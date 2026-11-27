import React, { useEffect, useRef, useState } from 'react';
import './HowItWorks.css';

function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const steps = [
    { num: "Step 1", title: "First Test Drive", desc: "Feel the real issue on the road before touching a wrench." },
    { num: "Step 2", title: "Checkup & Inspection", desc: "Proper diagnosis to find the true cause, not blind part changes." },
    { num: "Step 3", title: "Genuine Service", desc: "Careful work and quality parts—only what your car needs." },
    { num: "Step 4", title: "Final Test Drive & Deliver", desc: "Verified on the road again and handed back ready to drive." }
  ];

  useEffect(() => {
    // जेव्हा सेक्शन स्क्रीनवर दिसेल तेव्हा ॲनिमेशन सुरू करण्यासाठी
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // एकदा ॲनिमेशन झालं की नंतर परत होऊ नये म्हणून
        }
      },
      { threshold: 0.2 } // २०% सेक्शन दिसल्यावर ॲनिमेशन सुरू होईल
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

  return (
    <section className="how-it-works" ref={sectionRef}>
      <h2 className="section-title">How It <span>Works</span></h2>
      <div className={`steps-container ${isVisible ? 'visible' : ''}`}>
        {steps.map((step, index) => (
          <div 
            className="step" 
            key={index}
            // प्रत्येक कार्ड ०.२ सेकंदाच्या फरकाने येण्यासाठी (1st, then 2nd, then 3rd...)
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="step-num">{step.num}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default HowItWorks;