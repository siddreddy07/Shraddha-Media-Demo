import React, { useState } from 'react';

const OnCamera = ({ latest, currentSlide, nextSlide, prevSlide, categories, currentPage, totalPages, onPageChange }) => {
  // Ensure latest is an array and filter out invalid items
  const newsItems = Array.isArray(latest) ? latest.filter(item => item.url && item.title) : [];
  // State for full-screen mode
  const [fullScreenVideo, setFullScreenVideo] = useState(null);

  // Extract YouTube video ID from URL
  const getYouTubeId = (url) => {
    try {
      const urlObj = new URL(url);
      return urlObj.searchParams.get('v') || url.split('v=')[1]?.split('&')[0] || '';
    } catch {
      return '';
    }
  };

  // Handle full-screen toggle
  const toggleFullScreen = (youtubeId) => {
    setFullScreenVideo(youtubeId);
  };

  // Close full-screen on outside click
  const handleCloseFullScreen = (e) => {
    if (e.target === e.currentTarget) {
      setFullScreenVideo(null);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-2 py-8 max-w-7xl">
      {/* Slider Controls (visible only if multiple items exist) */}
      {newsItems.length > 1 && (
        <div className="flex justify-between items-center mb-6 sm:mb-8">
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

        <h1 className='font-bold text-2xl lg:text-4xl'>On Camera</h1>
        <p className='text-sm md:text-lg'>Latest reports and in-depth analysis, because On Camera matters.</p>
      {/* News Items Grid */}
      <div className="flex mt-4 flex-wrap gap-4 sm:gap-4 justify-center sm:justify-normal">
        {newsItems.length > 0 ? (
          newsItems.map((item, index) => {
            const youtubeId = getYouTubeId(item.url);
            // Only show the current slide item on mobile
            if (window.innerWidth < 640 && index !== currentSlide) return null;
            return (
              <div
                key={item.id}
                className={`
                  flex flex-col
                  ${newsItems.length === 1 ? 'w-full sm:w-[360px]' : 'w-full sm:w-[280px] md:w-[280px] lg:w-[260px]'}
                  max-w-[360px]
                `}
              >
                <div className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col h-full">
                  {youtubeId ? (
                    <div className="relative w-full" style={{ paddingTop: '56.25%' /* 16:9 Aspect Ratio */ }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full cursor-pointer"
                        src={`https://www.youtube.com/embed/${youtubeId}`}
                        title={item.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        onClick={() => toggleFullScreen(youtubeId)}
                      ></iframe>
                    </div>
                  ) : (
                    <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center">
                      <p className="text-gray-500">Invalid video URL</p>
                    </div>
                  )}
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-800 truncate">{item.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">By {item.user}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center w-full text-gray-600">No news items available.</p>
        )}
      </div>

      {/* Full-Screen Video Modal */}
      {fullScreenVideo && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-md flex items-center justify-center z-50"
          onClick={handleCloseFullScreen}
        >
          <div className="relative w-full max-w-5xl">
            <iframe
              className="w-full"
              style={{ height: '85vh' }}
              src={`https://www.youtube.com/embed/${fullScreenVideo}?autoplay=1`}
              title="Full-screen video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <button
              onClick={() => setFullScreenVideo(null)}
              className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => onPageChange(i + 1)}
              className={`px-3 py-1 rounded-lg text-sm ${
                currentPage === i + 1
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              } transition-colors`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default OnCamera;