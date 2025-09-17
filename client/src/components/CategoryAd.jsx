// CategoryAd.js
import { useEffect, useRef, useState } from "react";

const CategoryAd = () => {
  const adRef = useRef(null);
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    if (adRef.current) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        // Wait a bit to let AdSense render
        setTimeout(() => {
          // Show the container (there’s no official callback)
          setShowAd(true);
        }, 1000);
      } catch (e) {
        console.error("Adsense error:", e);
      }
    }
  }, []);

  if (!showAd) return null; // hide placeholder until ad is loaded

  return (
    <div
      style={{
        textAlign: "center",
        margin: "20px 0",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{
          display: "inline-block",
          width: "100%",
          maxWidth: "300px",
          height: "250px",
          boxSizing: "border-box",
        }}
        data-ad-client="ca-pub-8425118491523086"
        data-ad-slot="7463516768"
        data-ad-format="rectangle"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};

export default CategoryAd;
