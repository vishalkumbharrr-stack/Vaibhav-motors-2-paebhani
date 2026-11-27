import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './AllServices.css';

function AllServices() {
  // इथे सगळ्या सर्व्हिसेसचा डेटा टाका (किंवा हा डेटा वेगळ्या फाईलमध्ये ठेवा)
  const allServices = [
    { name: "General Car Service", image: "https://images.unsplash.com/photo-1613214150384-716e9d2d78a3?w=600&q=80" },
    { name: "Engine Repair", image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&q=80" },
    { name: "AC Repair & Service", image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?w=600&q=80" },
    { name: "Oil & Filter Change", image: "https://images.unsplash.com/photo-1632823463061-44322be9c7f6?w=600&q=80" },
    { name: "Wheel Alignment", image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=600&q=80" },
    { name: "Wheel Balancing", image: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=600&q=80" },
    { name: "Brake & Suspension", image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600&q=80" },
    { name: "Denting & Painting", image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80" },
    { name: "Electrical Work", image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?w=600&q=80" },
    { name: "Car Washing", image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=600&q=80" }
  ];

  return (
    <div className="all-services-page">
      <Navbar />
      <div className="all-services-container">
        <div className="page-header">
          <Link to="/" className="back-btn">← Back to Home</Link>
          <h2 className="section-title">All <span>Services</span></h2>
        </div>
        
        <div className="services-grid">
          {allServices.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-card__name">
                <p>{service.name}</p>
              </div>
              <div className="service-card__img">
                <img src={service.image} alt={service.name} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default AllServices;