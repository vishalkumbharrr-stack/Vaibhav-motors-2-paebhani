import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Gallery from '../components/Gallery/Gallery';
import './GalleryPage.css';

function GalleryPage() {
  return (
    <div className="gallery-page-wrapper">
      <Navbar />
      <div className="gallery-page-content">
        <Gallery />
      </div>
      <Footer />
    </div>
  );
}

export default GalleryPage;