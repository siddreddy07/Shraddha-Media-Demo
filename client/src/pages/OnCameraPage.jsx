import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const OnCameraPage = () => {
  const [videos, setVideos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState(null); // for modal

  // Convert YouTube URL to embed URL
  const getEmbedUrl = (url) => {
    try {
      const urlObj = new URL(url);
      const videoId = urlObj.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      return url;
    } catch {
      return url;
    }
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

  // Fetch videos from backend
  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/news/new/on-camera`,
          { params: { page: currentPage, limit: 15 } }
        );
        setVideos(res.data?.data || []);
        setTotalPages(res.data?.totalPages || 1);
      } catch (err) {
        console.error(err);
        setVideos([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, [currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Skeleton card
  const SkeletonCard = () => (
    <div className="bg-gray-200 animate-pulse rounded shadow p-6 aspect-video w-full"></div>
  );

  if (loading) {
    return (
      <div className="min-h-screen mt-10 px-6 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <h2 className="md:text-2xl text-sm font-semibold text-gray-800 mb-4">
          No Videos have been Published Yet.
        </h2>
        <Link
          to="/"
          className="text-blue-600 hover:underline text-lg font-medium"
        >
          Go to Homepage
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-8 py-8">
      <h1 className="text-3xl mt-6 font-bold mb-4">On Camera</h1>

      <div className="mt-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((video) => (
            <div
              key={video._id}
              onClick={() => setActiveVideo(getEmbedUrl(video.url))}
              className="bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col overflow-hidden cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="aspect-video w-full relative">
                <iframe
                  src={getEmbedUrl(video.url)}
                  title={video.title}
                  className="w-full h-full rounded-t-lg pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-white text-lg font-bold opacity-0 hover:opacity-100 transition">
                  ▶ Play
                </div>
              </div>

              {/* Info */}
              <div className="p-3 flex flex-col flex-1 justify-between">
                <h3 className="text-sm sm:text-base font-semibold line-clamp-2 mb-1">
                  {video.title}
                </h3>
                <div className="flex justify-between items-center text-xs sm:text-sm text-gray-500">
                  <span className="text-amber-800">
                    ~{video.user_id?.username || "Anonymous"}
                  </span>
                  <span className="text-gray-400">
                    {timeAgo(video.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-3 py-1">
            {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative bg-black rounded-lg overflow-hidden w-[90%] max-w-3xl aspect-video"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <iframe
              src={activeVideo}
              title="Video Player"
              className="w-full h-full"
              allowFullScreen
            />
            <button
              className="absolute top-2 right-2 text-white text-xl font-bold"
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

export default OnCameraPage;
