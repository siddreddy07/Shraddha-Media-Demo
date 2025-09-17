// InArticleAd.js
import { useEffect, useRef, useState } from "react";

const InArticleAd = () => {
  const adRef = useRef(null);
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    if (adRef.current) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        // Wait a bit to ensure the ad renders
        setTimeout(() => setShowAd(true), 1000);
      } catch (e) {
        console.error("Adsense error:", e);
      }
    }
  }, []);

  if (!showAd) return null;

  return (
    <div style={{ textAlign: "center", margin: "20px 0", width: "100%" }}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center" }}
        data-ad-layout="in-article"
        data-ad-format="fluid"
        data-ad-client="ca-pub-8425118491523086"
        data-ad-slot="7179132653"
      ></ins>
    </div>
  );
};

export default InArticleAd;
