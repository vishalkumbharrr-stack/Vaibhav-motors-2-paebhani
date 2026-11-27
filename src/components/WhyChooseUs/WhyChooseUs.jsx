import React, { useEffect, useRef, useState } from 'react';
import './WhyChooseUs.css';

// तुमच्या assets मधले फोटो इम्पोर्ट केले आहेत
import img1 from '../../assets/1.png'; 
import img2 from '../../assets/4.png';
import img3 from '../../assets/2.png';
import img4 from '../../assets/3.png';

function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const features = [
    {
      id: 1,
      title: "Honest Diagnosis",
      desc: "We find the exact issue first instead of blindly replacing parts. Our expert mechanics use advanced tools to pinpoint the real problem.",
      image: img1 // इथे नंबर 1 ऐवजी img1 टाकला आहे
    },
    {
      id: 2,
      title: "Clear Estimate First",
      desc: "You know the exact work and cost before we begin. No hidden charges, no surprises. Just transparent pricing you can trust.",
      image: img2 // इथे नंबर 2 ऐवजी img2 टाकला आहे
    },
    {
      id: 3,
      title: "Genuine Spare Parts",
      desc: "Reliable, original-grade parts that actually last on Indian roads. We only use OEM parts to ensure your car's longevity and safety.",
      image: img3 // इथे नंबर 3 ऐवजी img3 टाकला आहे
    },
    {
      id: 4,
      title: "Road-Tested Delivery",
      desc: "Every repair is test-driven and verified before handover. We don't just fix it; we ensure it runs perfectly on the road.",
      image: img4 // इथे नंबर 4 ऐवजी img4 टाकला आहे
    }
  ];

  return (
    <section className="why-us-section" ref={sectionRef}>
      <h2 className="section-title">Why Choose <span>Us?</span></h2>
      
      <div className={`features-container ${isVisible ? 'visible' : ''}`}>
        {features.map((item, index) => (
          <div 
            key={item.id} 
            className="feature-row"
            style={{ '--delay': `${index * 0.2}s` }}
          >
            <div className="feature-image">
              {/* आता इथे योग्य तो फोटो रेंडर होईल */}
              <img src={item.image} alt={item.title} />
            </div>
            
            <div className="feature-text">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;