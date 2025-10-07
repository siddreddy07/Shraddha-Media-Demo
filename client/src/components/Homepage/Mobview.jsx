import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import TopStoriesView from './TopStoriesView';

const categories = [
  'Top Stories',
  'News/Politics',
  'Movies & OTT',
  'Sports',
  'Fashion/Lifestyle',
  'Business & Finance',
  'Health/Fitness',
  'Editorial',
  'On Camera'
];

// Helper: format ISO datetime to "x ago"
const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  const now = new Date();
  const diffMs = now - date;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return `${diffSeconds}s ago`;
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};

// Convert YouTube URL to embed URL
const getEmbedUrl = (url) => {
  if (!url) return '';
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2] ? `https://www.youtube.com/embed/${match[2]}` : url;
};

const Mobview = () => {
const [selectedCategory, setSelectedCategory] = useState(() => {
  return localStorage.getItem('selectedCategory') || 'Top Stories';
});
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fullscreenVideo, setFullscreenVideo] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
  localStorage.setItem('selectedCategory', selectedCategory);
}, [selectedCategory]);


  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const encodedCategory = encodeURIComponent(selectedCategory.toLowerCase());
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/news/get-news/${encodedCategory}`
        );
        setNewsData(res.data.news || res.data);
      } catch (error) {
        console.error('Error fetching news:', error);
        setNewsData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, [selectedCategory]);

  const generateSlug = (text = '') => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // replace spaces/symbols with -
    .replace(/^-+|-+$/g, ''); // trim leading/trailing dashes
};

  const truncateText = (htmlText, maxChars) => {
    if (!htmlText) return '';
    const plain = htmlText.replace(/<[^>]+>/g, '');
    return plain.length > maxChars ? plain.slice(0, maxChars) + '...' : plain;
  };

  return (
    <div className="min-h-screen font-serif mt-10 bg-gray-50">
      {/* Header */}
      <div className="sticky top-16 z-20">
        <header className="bg-white shadow-md">
          <div className="flex overflow-x-auto bg-zinc-100 scrollbar-hide py-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 mx-2 text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? 'text-[#7a5515] border-b-2 border-[#7a5515]'
                    : 'text-gray-700 hover:text-[#7a5515] hover:bg-gray-100 rounded-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </header>

        <div className={`bg-zinc-100 py-1 ${selectedCategory === 'Top Stories' ? 'hidden' : 'flex'} justify-between items-center z-10 border-b border-gray-200`}>
          <h2 className="text-xl ml-6 font-bold text-gray-900">{selectedCategory}</h2>
          <h1
            onClick={() => navigate(`/${encodeURIComponent(selectedCategory.toLowerCase())}`)}
            className="text-[#7a5515] mr-4 hover:text-[#7a5515] font-semibold text-xs hover:underline"
          >
            View More
          </h1>
        </div>
              
      </div>

      {/* News Section */}
      <main className="px-6 py-6 max-w-4xl mx-auto space-y-3">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden animate-pulse">
              <div className="w-full h-64 bg-gray-300" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-300 rounded w-3/4 mx-auto" />
                <div className="h-3 bg-gray-200 rounded w-5/6 mx-auto" />
                <div className="flex justify-between mt-4 text-xs text-gray-400">
                  <div className="h-3 w-16 bg-gray-200 rounded" />
                  <div className="h-3 w-24 bg-gray-200 rounded" />
                </div>
              </div>
            </div>
          ))
        ) : selectedCategory === "Top Stories" ? (
          <TopStoriesView newsData={newsData} truncateText={truncateText} />
        ) : newsData.length > 0 ? (
          newsData.map((news) => (
            <div
              key={news._id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Image or Video */}
              {selectedCategory.toLowerCase() === 'on camera' && news.url ? (
                <div className="relative w-full h-64 bg-black flex items-center justify-center cursor-pointer">
                  <iframe
                    src={getEmbedUrl(news.url)}
                    title={news.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <div
                    onClick={() => setFullscreenVideo(getEmbedUrl(news.url))}
                    className="absolute flex items-center justify-center w-16 h-16 bg-black bg-opacity-40 rounded-full text-white text-4xl hover:bg-opacity-60 transition cursor-pointer"
                  >
                    ▶
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-64">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />
                  {news.trending && (
                    <span className="absolute top-3 left-3 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-sm shadow">
                      Trending
                    </span>
                  )}
                </div>
              )}

              <div
                onClick={() => {
                  if (news?.category) {
                    navigate(`/news/${encodeURIComponent(news.category)}/${generateSlug(news.title)}/${news._id}`);
                  }
                }}
                className="p-2"
              >
                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 text-start">
                  {news.title}
                </h3>
                <p className="text-gray-600 text-xs mt-2 line-clamp-3 text-start">
                  {truncateText(news.description, 180)}
                </p>
                <div className="mt-3 flex justify-between items-center text-xs text-gray-500">
                  <span className="font-semibold font-sans text-[#7a5515]">
                    {formatRelativeTime(news.createdAt || news.date || news.updatedAt)}
                  </span>
                  <span className="font-semibold text-[#7a5515]">
                    ~ {news.user_id?.username || 'Admin'}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No news found.</p>
        )}
      </main>

      {/* Fullscreen Video Overlay */}
      {fullscreenVideo && (
        <div
          onClick={() => setFullscreenVideo(null)}
          className="fixed inset-0 bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <iframe
            src={fullscreenVideo}
            title="Fullscreen Video"
            className="w-full max-w-3xl h-[60vh] sm:h-[80vh]"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default Mobview;
