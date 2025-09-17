import React, { useState } from "react";
import { Link } from "react-router-dom";
import CategoryAd from "./CategoryAd";

const OnCameraSection = ({ videos }) => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Format "time ago"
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

  // Convert YouTube URL to embed URL
  const getEmbedUrl = (url) => {
    try {
      const urlObj = new URL(url);
      const videoId = urlObj.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      return url; // fallback if not YouTube
    } catch (err) {
      return url; // fallback for invalid URLs
    }
  };

  const closeModal = () => setSelectedVideo(null);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) closeModal();
  };

  // Safely slice videos to display only 4
  const displayVideos = videos && videos.length > 0 ? videos.slice(0, 4) : [];

  return (
    <div className="mt-8">
      <CategoryAd/>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl md:text-3xl border-l-4 border-amber-800 font-bold text-gray-800 pl-3">
          On Camera
        </h2>
        
        {videos && videos.length > 4 && (
          <Link
            to="/news/on-camera"
            className="text-amber-800 hover:underline hover:cursor-pointer text-sm md:text-base font-medium"
          >
            Show more
          </Link>
        )}
      </div>
        

      {displayVideos.length === 0 ? (
        <div className="text-gray-600">No Videos have been published yet</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayVideos.map((video) => (
            <div
              key={video._id}
              className="bg-white rounded-lg overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="aspect-video w-full">
                <iframe
                  src={getEmbedUrl(video.url)}
                  title={video.title}
                  className="w-full h-full pointer-events-none"
                  allowFullScreen
                />
              </div>
              <div className="p-3">
                <h4 className="text-sm sm:text-base font-semibold line-clamp-2 text-gray-800">
                  {video.title}
                </h4>
                <div className="flex items-center justify-between w-full mt-1">
                  <p className="text-xs text-gray-500">{timeAgo(video.createdAt)}</p>
                  <p className="text-xs font-semibold text-amber-800">
                    ~ {video.user_id ? video.user_id.username : "Anonymous"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedVideo && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-md bg-opacity-60 flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
        >
          <div className="relative bg-white rounded-lg w-full max-w-4xl overflow-hidden">
            <button
              onClick={closeModal}
              className="absolute -top-10 right-2 text-white text-2xl font-bold"
            >
              ×
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={`${getEmbedUrl(selectedVideo.url)}?autoplay=1`}
                title={selectedVideo.title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
            <div className="p-4">
              <h4 className="text-lg font-semibold text-gray-800">{selectedVideo.title}</h4>
              <div className="flex items-center justify-between w-full mt-2">
                <p className="text-sm text-gray-500">{timeAgo(selectedVideo.createdAt)}</p>
                <p className="text-sm font-semibold text-amber-800">
                  ~ {selectedVideo.user_id ? selectedVideo.user_id.username : "Anonymous"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnCameraSection;
