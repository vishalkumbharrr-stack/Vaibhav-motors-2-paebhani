import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    service: '',
    date: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // WhatsApp वर पाठवायचा मेसेज तयार करणे
    const whatsappMessage = encodeURIComponent(
      `Hello Vaibhav Motors, I want to book a service.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nCar: ${formData.carModel}\nService: ${formData.service}\nDate: ${formData.date}`
    );

    // डायरेक्ट WhatsApp उघडण्यासाठी
    window.open(`https://wa.me/918087267039?text=${whatsappMessage}`, '_blank');
    
    // फॉर्म रिसेट करणे
    setFormData({
      name: '',
      phone: '',
      carModel: '',
      service: '',
      date: '',
    });
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact <span>Us</span></h2>

      <div className="contact-container">
        <div className="contact-form">
          <h3>Book a Service</h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone / WhatsApp Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="carModel"
              placeholder="Car Brand & Model (e.g., Swift, Creta)"
              value={formData.carModel}
              onChange={handleChange}
              required
            />
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select Service</option>
              <option value="General Service">General Service</option>
              <option value="Engine & Mechanical">Engine & Mechanical</option>
              <option value="Brake & Suspension">Brake & Suspension</option>
              <option value="AC & Electrical">AC Repair & Electrical</option>
              <option value="Denting & Painting">Denting & Painting</option>
              <option value="Detailing & Wash">Foam Wash & Detailing</option>
              <option value="Full Checkup">Not Sure — Need Full Checkup</option>
            </select>
            
            <input
              type={formData.date ? "date" : "text"}
              name="date"
              placeholder="dd/mm/yyyy"
              value={formData.date}
              onChange={handleChange}
              onFocus={(e) => (e.target.type = "date")}
              onBlur={(e) => {
                if (!e.target.value) e.target.type = "text";
              }}
              required
            />

            <button
              type="submit"
              className="btn-primary"
              style={{ marginTop: '1rem' }}
            >
              Request Appointment On WhatsApp
            </button>

            <p className="form-note" style={{ color: '#22c55e', fontWeight: '600', marginTop: '1rem', textAlign: 'center' }}>
              ✨ 100% Free Booking! No advance payment required. 
            </p>
          </form>
        </div>

        <div className="contact-info">
          <div className="info-item">
            <span>📍</span>
            <p>
              MIDC CORNER, NEAR, Parbhani - Basmat Rd, in front of MILK DAIRY, Madhav Nagar,
              Parbhani, MH 431402
            </p>
          </div>
          <div className="info-item">
            <span>📞</span>
            <p>
              <a href="tel:+918087267039">+91 8087267039</a>
            </p>
          </div>
          <div className="info-item">
            <span>🕒</span>
            <p>
              Mon-Sat: 10:00 AM – 10:00 PM
              <br />
              Sunday: Closed
            </p>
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
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;