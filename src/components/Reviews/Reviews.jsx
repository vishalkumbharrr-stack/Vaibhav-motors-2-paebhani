import React, { useEffect } from 'react';
import './Reviews.css';

function Reviews() {
  useEffect(() => {
    // Featurable ची स्क्रिप्ट डायनॅमिकली लोड करण्यासाठी
    const scriptId = 'featurable-script';
    
    // जर स्क्रिप्ट आधीच लोड झाली असेल तर पुन्हा लोड करू नये
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://cdn.featurable.com/widget/v2/embed.js';
      script.defer = true;
      script.charset = 'UTF-8';
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="reviews-section" id="reviews">
      <h2 className="section-title">Customer <span>Reviews</span></h2>
      
      <div className="reviews-container">
        {/* तुमचा नवीन Featurable Widget ID इथे अपडेट केला आहे */}
        <div 
          id="featurable-3891b3a8-6563-4768-beee-1069ebc183d9" 
          data-featurable-async
        ></div>
      </div>
    </section>
  );
}

export default Reviews;