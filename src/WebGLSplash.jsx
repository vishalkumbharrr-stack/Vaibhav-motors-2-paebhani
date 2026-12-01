import React, { useEffect, useRef, useState } from 'react';
import TubesCursor from 'threejs-components/build/cursors/tubes1.min.js';
import './WebGLSplash.css';
import logo from './assets/logo.png'; 

function WebGLSplash({ onFinish }) {
  const canvasRef = useRef(null);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // जर कॅनव्हास आधीच वापरात असेल तर पुन्हा सुरू करू नका
    if (!canvasRef.current) return;

    const app = TubesCursor(canvasRef.current, {
      tubes: {
        colors: ["#e60000", "#ffffff", "#111111"],
        lights: {
          intensity: 200,
          colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"]
        }
      }
    });

    const handleClick = () => {
      const colors = randomColors(3);
      const lightsColors = randomColors(4);
      app.tubes.setColors(colors);
      app.tubes.setLightsColors(lightsColors);
    };

    document.body.addEventListener('click', handleClick);

    const timer1 = setTimeout(() => setIsFading(true), 4000);
    const timer2 = setTimeout(() => {
      if (onFinish) onFinish();
    }, 4500);

    // ==========================================
    // ॲनिमेशन थांबवण्यासाठी आणि GPU मेमरी फ्री करण्यासाठी क्लिनअप
    // ==========================================
    return () => {
      document.body.removeEventListener('click', handleClick);
      clearTimeout(timer1);
      clearTimeout(timer2);

      // Three.js चा WebGL कॉन्टेक्स्ट बंद करा जेणेकरून पुढच्या पेजवर एरर येणार नाही
      if (canvasRef.current) {
        const gl = canvasRef.current.getContext('webgl2') || canvasRef.current.getContext('webgl');
        if (gl) {
          const ext = gl.getExtension('WEBGL_lose_context');
          if (ext) ext.loseContext();
        }
      }
    };
  }, [onFinish]);

  function randomColors(count) {
    return new Array(count)
      .fill(0)
      .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
  }

  return (
    <div className={`webgl-splash-wrapper ${isFading ? 'fade-out' : ''}`}>
      <canvas id="splash-canvas" ref={canvasRef}></canvas>
      
      <div className="splash-hero">
        <img src={logo} alt="Vaibhav Motors Logo" className="splash-logo" />
      </div>
    </div>
  );
}

export default WebGLSplash;