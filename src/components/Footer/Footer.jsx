import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h2>VAIBHAV <span>MOTORS</span></h2>
          <p>Premium car care and repair services. We ensure your car runs smoothly and safely.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li><li>About Us</li><li>Gallery</li><li>Reviews</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Our Services</h4>
          <ul>
            <li>General Service</li>
            <li>AC Repair</li>
            <li>Denting & Painting</li>
            <li>Diagnostics</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>📍 MIDC CORNER, NEAR, Parbhani - Basmat Rd, in front of MILK DAIRY, Madhav Nagar, Parbhani, MH 431402</p>
          <p>📞 +91 8087267039</p>
          <p>✉️ vaibhavmotors01@gmail.com</p>
          <div className="social-links">
            <span>FB</span> <span>IG</span> <span>YT</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 VAIBHAV MOTORS. All rights reserved. | Privacy Policy | Terms & Conditions</p>
      </div>
    </footer>
  );
}
export default Footer;