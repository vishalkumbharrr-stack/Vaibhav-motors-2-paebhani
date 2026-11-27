import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // जेव्हा पेज बदलेल, तेव्हा स्क्रीन अगदी वरती (Top) स्क्रोल होईल
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // हा कंपोनंट स्क्रीनवर काहीही दाखवत नाही
}

export default ScrollToTop;