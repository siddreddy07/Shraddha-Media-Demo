import { useEffect } from "react";
import InArticleAd from "./InArticleAd";

export default function ArticleContent({ html }) {
  useEffect(() => {
    // Find all YouTube thumbnails
    const thumbs = document.querySelectorAll(".article-content .youtube-thumbnail");

    thumbs.forEach((thumb) => {
      const videoId = thumb.getAttribute("data-video");
      if (!videoId) return;

      // Avoid adding multiple listeners
      if (thumb.dataset.attached) return;
      thumb.dataset.attached = "true";

      thumb.addEventListener("click", () => {
        const wrapper = thumb.closest(".youtube-embed-wrapper");
        wrapper.innerHTML = `
          <div class="youtube-iframe-container">
            <iframe 
              src="https://www.youtube.com/embed/${videoId}?autoplay=1"
              title="YouTube video"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        `;
      });
    });
  }, [html]); // runs every time html changes

  return (
    <div className="article-content-wrapper">
      {/* Article content */}
      <div
        className="text-gray-600 article-content text-start"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* Render CategoryAd only if html has actual content */}
      {html && html.trim() !== "" && <InArticleAd />}
    </div>
  );
}
