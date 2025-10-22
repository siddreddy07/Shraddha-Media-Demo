import React, { useState } from 'react';

const OnCamera = ({ latest, currentSlide, nextSlide, prevSlide }) => {
  // Ensure latest is an array and filter out invalid items
  const newsItems = Array.isArray(latest) ? latest.filter(item => item.url && item.title) : [];
  // State for full-screen video modal
  const [activeVideo, setActiveVideo] = useState(null);

  // Extract YouTube video ID from URL
  const getYouTubeId = (url) => {
    try {
      const urlObj = new URL(url);
      return urlObj.searchParams.get('v') || url.split('v=')[1]?.split('&')[0] || '';
    } catch {
      return '';
    }
  };

  // Convert YouTube URL to embed URL
  const getEmbedUrl = (url) => {
    const videoId = getYouTubeId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
  };

  // Calculate "time ago"
  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;

    const seconds = Math.floor(diffMs / 1000);
    if (seconds < 60) return `${seconds}s ago`;

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;

    const weeks = Math.floor(days / 7);
    if (weeks < 52) return `${weeks}w ago`;

    const years = Math.floor(days / 365);
    return `${years}y ago`;
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl mt-2 font-bold mb-2">On Camera</h1>
      <p className="text-sm md:text-lg text-gray-600 mb-6">
        Latest reports and in-depth analysis, because On Camera matters.
      </p>

      {/* Slider Controls (visible only if multiple items exist) */}
      {newsItems.length > 1 && (
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={prevSlide}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors"
            disabled={currentSlide === 0}
          >
            Previous
          </button>
          <span className="text-gray-600">
            Slide {currentSlide + 1} of {newsItems.length}
          </span>
          <button
            onClick={nextSlide}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors"
            disabled={currentSlide === newsItems.length - 1}
          >
            Next
          </button>
        </div>
      )}

      {/* News Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {newsItems.length > 0 ? (
          newsItems.map((item, index) => {
            const embedUrl = getEmbedUrl(item.url);
            // Only show the current slide item on mobile
            if (window.innerWidth < 640 && index !== currentSlide) return null;
            return (
              <div
                key={item.id}
                onClick={() => setActiveVideo(item)}
                className="bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col overflow-hidden cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative w-full aspect-video">
                  {embedUrl ? (
                    <>
                      <iframe
                        src={embedUrl}
                        title={item.title}
                        className="w-full h-full rounded-t-lg pointer-events-none"
                        frameBorder="0"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-white text-lg font-bold opacity-0 hover:opacity-100 transition">
                        ▶ Play
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center rounded-t-lg">
                      <p className="text-gray-500">Invalid video URL</p>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-1 justify-between">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2 mb-1">
                    {item.title}
                  </h3>
                  <div className="flex justify-between items-center text-xs sm:text-sm text-gray-500">
                    <span className="text-amber-800">{item.user || 'Anonymous'}</span>
                    <span>{timeAgo(item.date)}</span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center w-full text-gray-600 col-span-full">
            No news items available.
          </p>
        )}
      </div>

      {/* Full-Screen Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-[90%] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video */}
            <div className="bg-black rounded-t-lg overflow-hidden aspect-video">
              <iframe
                src={`${getEmbedUrl(activeVideo.url)}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {/* Video Info */}
            <div className="bg-white rounded-b-lg p-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-2 mb-1">
                {activeVideo.title}
              </h3>
              <div className="flex justify-between items-center text-xs sm:text-sm text-gray-500">
                <span className="text-amber-800">{activeVideo.user || 'Anonymous'}</span>
                <span>{timeAgo(activeVideo.date)}</span>
              </div>
            </div>
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-white text-xl font-bold bg-red-600 px-3 py-1 rounded-lg hover:bg-red-700 transition-colors"
              onClick={() => setActiveVideo(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnCamera;