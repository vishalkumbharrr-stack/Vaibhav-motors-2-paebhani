import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact <span>Us</span></h2>
      <div className="contact-container">
        <div className="contact-form">
          <h3>Book a Service</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Full Name" required />
            <input type="tel" placeholder="Phone Number" required />
            <input type="text" placeholder="Car Model" required />
            <select required defaultValue="">
              <option value="" disabled>Select Service</option>
              <option>General Service</option>
              <option>AC Repair</option>
              <option>Denting & Painting</option>
            </select>
            <button type="submit" className="btn-primary" style={{marginTop: '1rem'}}>Request Appointment</button>
          </form>
        </div>
        <div className="contact-info">
          <div className="info-item">
            <span>📍</span>
            <p>MIDC CORNER, NEAR, Parbhani - Basmat Rd, in front of MILK DAIRY, Madhav Nagar,
Parbhani, MH 431402</p>
          </div>
          <div className="info-item">
            <span>📞</span>
            <p>+91 8087267039</p>
          </div>
          <div className="info-item">
            <span>🕒</span>
            <p>Mon-Sat: 10:00 AM – 10:00 PM<br/>Sunday: Closed</p>
          </div>
          <div className="map-container">
  <iframe 
    src="https://maps.google.com/maps?q=19.25751985330674,76.80896492087695&hl=en&z=18&output=embed" 
    width="100%" 
    height="300" 
    style={{ border: 0, borderRadius: '8px' }} 
    allowFullScreen="" 
    loading="lazy" 
    referrerPolicy="no-referrer-when-downgrade"
    title="Vaibhav Motors Location"
  ></iframe>
</div>
        </div>
      </div>
    </section>
  );
}
export default Contact;