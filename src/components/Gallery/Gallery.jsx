import React from 'react';
import './Gallery.css';

function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600&q=80",
    "https://images.unsplash.com/photo-1552930294-6b595f4c2974?w=600&q=80",
    "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=600&q=80",
    "https://images.unsplash.com/photo-1493238792000-8113da705763?w=600&q=80",
    "https://images.unsplash.com/photo-1503376713910-4b6a8e44f7e8?w=600&q=80",
    "https://images.unsplash.com/photo-1613214150384-716e9d2d78a3?w=600&q=80"
  ];

  return (
    <section className="gallery" id="gallery">
      <h2 className="section-title">Our Work <span>Gallery</span></h2>
      <div className="gallery-grid">
        {images.map((img, i) => (
          <div className="gallery-item" key={i}>
            <img src={img} alt={`Gallery ${i+1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
export default Gallery;