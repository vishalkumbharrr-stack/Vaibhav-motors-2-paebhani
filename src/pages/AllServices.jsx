import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './AllServices.css';

function AllServices() {
  const [activeTab, setActiveTab] = useState('All');
  const [hoveredService, setHoveredService] = useState(null); 
  const [popupPos, setPopupPos] = useState({ x: 0, y: 0, isLeft: false }); 

  const categories = [
    'All', 'Routine & Maintenance', 'Engine & Mechanical', 'AC & Electrical', 'Denting & Detailing'
  ];

  const allServices = [
    { 
      name: "General Car Service", 
      category: "Routine & Maintenance", 
      image: "https://images.unsplash.com/photo-1613214150384-716e9d2d78a3?w=600&q=80",
      details: ["Engine Oil Replacement", "Oil Filter Change", "Air & Cabin Filter Cleaning", "Fluid Top-up (Brake, Coolant)", "50-Point Safety Checkup"]
    },
    { 
      name: "Oil & Filter Change", 
      category: "Routine & Maintenance", 
      image: "https://images.unsplash.com/photo-1632823463061-44322be9c7f6?w=600&q=80",
      details: ["Premium Engine Oil Flush", "New Oil Filter Installation", "Drain Plug Check", "Oil Level Verification"]
    },
    { 
      name: "Brake Inspection & Service", 
      category: "Routine & Maintenance", 
      image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600&q=80",
      details: ["Brake Pad Thickness Check", "Disc Rotor Inspection", "Brake Fluid Top-up", "Caliper Cleaning", "Test Drive"]
    },
    { 
      name: "Suspension & Steering Work", 
      category: "Engine & Mechanical", 
      image: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=600&q=80",
      details: ["Shock Absorber Check", "Steering Rack Inspection", "Control Arm Bushing Check", "Wheel Alignment"]
    },
    { 
      name: "Engine Diagnostics & Repair", 
      category: "Engine & Mechanical", 
      image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&q=80",
      details: ["OBD-II Computer Scan", "Engine Noise & Vibration Check", "Sensor Testing", "Component Repair/Replacement"]
    },
    { 
      name: "Clutch & Transmission Care", 
      category: "Engine & Mechanical", 
      image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=600&q=80",
      details: ["Clutch Plate Inspection", "Transmission Fluid Change", "Gear Linkage Adjustment", "Clutch Pedal Play Check"]
    },
    { 
      name: "Car AC Service & Repair", 
      category: "AC & Electrical", 
      image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?w=600&q=80",
      details: ["AC Gas Top-up", "Compressor Check", "Condenser Coil Cleaning", "Cabin Air Filter Change", "Cooling Coil Check"]
    },
    { 
      name: "Electrical & Battery Check", 
      category: "AC & Electrical", 
      image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?w=600&q=80",
      details: ["Battery Health Test", "Alternator Output Check", "Starter Motor Check", "Fuse & Wiring Inspection"]
    },
    { 
      name: "Denting & Painting", 
      category: "Denting & Detailing", 
      image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80",
      details: ["Dent Pulling", "Panel Beating & Alignment", "Scratch Touch-up", "Color Matching & Painting", "Buffing & Polishing"]
    },
    { 
      name: "Foam Wash & Detailing", 
      category: "Denting & Detailing", 
      image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=600&q=80",
      details: ["Snow Foam Exterior Wash", "Interior Vacuuming", "Dashboard Polishing", "Tyre & Alloy Cleaning", "Wax Coating"]
    }
  ];

  const filteredServices = activeTab === 'All' 
    ? allServices 
    : allServices.filter(service => service.category === activeTab);

  const handleMouseEnter = (e, service) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeft = rect.left < window.innerWidth / 2;
    
    setHoveredService(service);
    setPopupPos({
      x: isLeft ? rect.right + 20 : rect.left - 20,
      y: rect.top,
      isLeft: isLeft
    });
  };

  return (
    <div className="all-services-page">
      <Navbar />
      
      <div className="all-services-container">
        <div className="page-header">
          <Link to="/" className="back-btn">← Back to Home</Link>
          <h2 className="section-title">All <span>Services</span></h2>
          <p className="services-subtitle">
            Honest checkups, genuine parts, and reliable repairs—tailored to what your car actually needs.
          </p>
        </div>

        <div className="filter-tabs">
          {categories.map((cat, index) => (
            <button 
              key={index} 
              className={`filter-tab ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="services-grid">
          {filteredServices.map((service, index) => (
            <div 
              className="service-card" 
              key={index}
              onMouseEnter={(e) => handleMouseEnter(e, service)} 
              onMouseLeave={() => setHoveredService(null)}    
            >
              <div className="service-card__img">
                <img src={service.image} alt={service.name} />
              </div>

              <div className="service-card__text">
                <h3>{service.name}</h3>
              </div>

              {/* खालून येणारी लाल पट्टी - आता यात सर्व्हिसचं नाव दिसेल */}
              <div className="service-card__bar">
                <p>{service.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="cta-strip">
          <h3>Ready to give your car the care it deserves?</h3>
          <div className="cta-buttons">
            <Link to="/contact" className="btn-primary">Book Service</Link>
            <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="btn-outline">
              WhatsApp Inquiry
            </a>
          </div>
        </div>

      </div>
      <Footer />

      {/* फक्त मजकूर (Text) दाखवणारा भाग */}
      {hoveredService && (
        <div 
          className="floating-text-wrapper"
          style={{
            left: `${popupPos.x}px`,
            top: `${popupPos.y}px`,
            transform: popupPos.isLeft ? 'none' : 'translateX(-100%)'
          }}
        >
          <div className="floating-text-content">
            <h4>What's Included:</h4>
            <ul>
              {hoveredService.details.map((detail, index) => (
                <li key={index}>✓ {detail}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllServices;