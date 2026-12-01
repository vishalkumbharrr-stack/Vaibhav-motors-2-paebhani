import React, { useState } from 'react';
import './Gallery.css';

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  // गॅरेजचे २४ प्रीमियम फोटो
  const imageUrls = [
    "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=500&q=80", // Engine
    "https://images.unsplash.com/photo-1613214150384-716e9d2d78a3?w=500&q=80", // Car Service
    "https://images.unsplash.com/photo-1552930294-6b595f4c2974?w=500&q=80",    // Detailing
    "https://images.unsplash.com/photo-1632823463061-44322be9c7f6?w=500&q=80", // Oil Change
    "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=500&q=80", // Wheel
    "https://images.unsplash.com/photo-1493238792000-8113da705763?w=500&q=80", // Workshop
    "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500&q=80", // Mechanic
    "https://images.unsplash.com/photo-1503376713910-4b6a8e44f7e8?w=500&q=80", // Car Wash
    "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=500&q=80", // Engine Repair
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80",    // Tyres
    "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500&q=80", // Garage Door
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80",    // Luxury Car
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&q=80", // Mechanic Hands
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=500&q=80", // Car Details
    "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=500&q=80", // Classic Car
    "https://images.unsplash.com/photo-1600661653561-629509216228?w=500&q=80", // Diagnostics
    "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&q=80", // Car Wash
    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=500&q=80", // Sports Car
    "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=500&q=80",    // Mechanic Tool
    "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=500&q=80", // Interior
    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=500&q=80",    // Painting
    "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=500&q=80", // Engine
    "https://images.unsplash.com/photo-1504215680905-0eb4d4e33a60?w=500&q=80", // Driving
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80"     // Tyre Change
  ];

  const images = imageUrls.map((src, i) => ({
    id: i,
    src: src,
    alt: `Garage Work ${i + 1}`
  }));

  return (
    <div className="gallery-wrapper">
      <div className="gallery-header">
        <h2>Our Work Gallery</h2>
        <h3>Straight from the workshop</h3>
      </div>

      <section className="gallery">
        {images.map((img, index) => (
          <div
            key={img.id}
            className={`gallery__item ${selectedIndex === index ? 'checked' : ''}`}
            style={{ 
              '--k': index, 
              '--total': images.length 
            }}
            onClick={() => setSelectedIndex(index)}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </section>
    </div>
  );
}

export default Gallery;