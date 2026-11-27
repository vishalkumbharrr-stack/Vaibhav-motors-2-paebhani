import { useRef, useEffect, useState } from 'react';
import './VideoSplash.css';
import introVideo from './assets/intro.mp4'; 

function VideoSplash({ onFinish }) {
  const videoRef = useRef(null);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log('Autoplay blocked:', err);
      });
    }
  }, []);

  const handleVideoEnd = () => {
    setFadeOut(true);
    setTimeout(() => onFinish(), 600); 
  };

  return (
    <div className={`video-splash ${fadeOut ? 'hide' : ''}`}>
      <video
        ref={videoRef}
        src={introVideo}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="splash-video"
      />
    </div>
  );
}
export default VideoSplash;