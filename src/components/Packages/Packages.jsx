import React from 'react';
import './Packages.css';

function Packages() {
  return (
    <section className="packages" id="packages">
      <h2 className="section-title">Service <span>Packages</span></h2>
      <div className="pricing-grid">
        <div className="pricing-card">
          <h3>Basic</h3>
          <div className="price">₹1,499<span>/service</span></div>
          <ul>
            <li>✅ Engine Oil Change</li>
            <li>✅ General Checkup</li>
            <li>✅ Car Wash</li>
          </ul>
          <button className="btn-outline" style={{width: '100%', padding: '1rem'}}>Select Plan</button>
        </div>
        
        <div className="pricing-card popular">
          <div className="badge">Most Popular</div>
          <h3>Standard</h3>
          <div className="price">₹2,999<span>/service</span></div>
          <ul>
            <li>✅ All Basic Features</li>
            <li>✅ Wheel Alignment</li>
            <li>✅ AC Checkup</li>
            <li>✅ Brake Inspection</li>
          </ul>
          <button className="btn-primary" style={{width: '100%', padding: '1rem'}}>Select Plan</button>
        </div>

        <div className="pricing-card">
          <h3>Premium</h3>
          <div className="price">₹4,999<span>/service</span></div>
          <ul>
            <li>✅ All Standard Features</li>
            <li>✅ Full Detailing & Polish</li>
            <li>✅ Suspension Check</li>
            <li>✅ Free Pickup & Drop</li>
          </ul>
          <button className="btn-outline" style={{width: '100%', padding: '1rem'}}>Select Plan</button>
        </div>
      </div>
    </section>
  );
}
export default Packages;