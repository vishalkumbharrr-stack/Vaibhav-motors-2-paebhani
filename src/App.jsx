import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import WebGLSplash from './WebGLSplash';
import Home from './pages/Home';
import AllServices from './pages/AllServices';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import './App.css';

// हा नवीन अपडेटेड कंपोनंट आहे
function ScrollToTopAndHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // जर लिंक मध्ये #services असेल तर त्या सेक्शनवर स्क्रोल करा
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // अन्यथा पेज अगदी वर न्या
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <BrowserRouter>
      <ScrollToTopAndHash /> {/* इथे नवीन कंपोनंट वापरला आहे */}
      
      {showSplash ? (
        <WebGLSplash onFinish={() => setShowSplash(false)} />
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all-services" element={<AllServices />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          
        </Routes>
        
      )}
    </BrowserRouter>
  );
}

export default App;