import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

import img1 from '../../assets/11.png'; 
import img2 from '../../assets/22.png';
import img3 from '../../assets/33.png';
import img4 from '../../assets/44.png';

function Services() {
  const services = [
    { name: "Routine Maintenance & Periodic Servicing", image: img1 },
    { name: "Mechanical & Engine Repairs", image: img2 },
    { name: "Electrical & AC Services", image: img3 },
    { name: "Detailing, Washing & Protection", image: img4 }
  ];

  return (
    <section className="services-section" id="services">
      <h2 className="section-title">Our <span>Services</span></h2>
      
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-card__img">
              <img src={service.image} alt={service.name} />
            </div>
            
            <div className="service-card__text">
              <h3>{service.name}</h3>
            </div>

            {/* खालून येणारी लाल पट्टी */}
            <div className="service-card__bar">
              <p>{service.name}</p>
            </div>
          </div>
        ))}

        {/* ५ वा बॉक्स: See More (ॲरो ॲनिमेशन सह) */}
        <Link to="/all-services" className="service-card see-more-card">
          <div className="see-more-content">
            <div className="arrow">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p>View All Services</p>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default Services;