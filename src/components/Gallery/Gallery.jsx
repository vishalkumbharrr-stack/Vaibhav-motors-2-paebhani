import React, { useState } from 'react';
import './Gallery.css';

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const mediaItems = [
    { id: 1, youtubeId: "kl8EViNWTWg" },
    { id: 2, youtubeId: "cDSXyAjoA3Q" },
    { id: 3, youtubeId: "Cgbg4e6wPLA" },
    { id: 4, youtubeId: "g7HwS4CKlE8" },
    { id: 5, youtubeId: "fZX9NOG-Kf0" },
    { id: 6, youtubeId: "z_r1h54ar6c" },
    { id: 7, youtubeId: "aKjn1li8vwM" },
    { id: 8, youtubeId: "ge4ygGsP0y0" },
    { id: 9, youtubeId: "FP_dzouyUfc" },
    { id: 10, youtubeId: "YVWmkJn2LA4" },
    { id: 11, youtubeId: "A7KYG5beRnk" },
    { id: 12, youtubeId: "R8oRM7wHfWQ" },
    { id: 13, youtubeId: "19vg6sbSQrE" },
    { id: 14, youtubeId: "7y_pTKyKOFM" },
    { id: 15, youtubeId: "mI68x3k9pIw" },
    { id: 16, youtubeId: "G_bPk8PgvtM" },
    { id: 17, youtubeId: "fs88-bujXCY" },
    { id: 18, youtubeId: "fnvg6uUwzYM" },
    { id: 19, youtubeId: "4c7h4mevgQE" },
    { id: 20, youtubeId: "oRMn3ZsIPcQ" },
    { id: 21, youtubeId: "tqhFTSGcxvE" },
    { id: 22, youtubeId: "dOVm3EYj-8Y" },
    { id: 23, youtubeId: "xSDv-GSwdJ0" },
    { id: 24, youtubeId: "Et4_n620M-A" },
  ];

  return (
    <div className="gallery-wrapper">
      <div className="gallery-header">
        {/* ⬇️ इथे h1 आणि p वापरलं आहे ⬇️ */}
        <h1 className="section-title">Our Work <span>Gallery</span></h1>
        <p className="gallery-subtitle">Straight from the workshop</p>
      </div>

      <section className="gallery">
        {mediaItems.map((item, index) => {
          const isSelected = selectedIndex === index;
          
          return (
            <div
              key={index}
              className={`gallery__item ${isSelected ? 'checked' : ''}`}
              style={{ '--k': index, '--total': mediaItems.length }}
              onClick={() => setSelectedIndex(index)}
            >
              {isSelected ? (
                <iframe 
                  src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&mute=0&controls=1&rel=0&playsinline=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              ) : (
                <img 
                  src={`https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`} 
                  alt="Video Thumbnail" 
                />
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default Gallery;