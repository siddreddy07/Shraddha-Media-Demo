import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CategoryNewsPage = () => {
  const { category } = useParams();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [newsData, setNewsData] = useState({ latest: [], categories: {} });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  function timeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date; // difference in milliseconds

    const seconds = Math.floor(diffMs / 1000);
    if (seconds < 60) return 'just now';

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}min ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/news/news-category`, {
          params: { category, page: currentPage, limit: 15 }
        });
        setNewsData(response.data.data);
        setTotalPages(response.data.data.totalPages);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching news:', error);
        setLoading(false);
      }
    };

    fetchNews();
  }, [category, currentPage]);

  useEffect(() => {
    if (newsData.latest.length > 1) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % Math.min(newsData.latest.length - 1, 3));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [newsData.latest]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.min(newsData.latest.length - 1, 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.min(newsData.latest.length - 1, 3)) % Math.min(newsData.latest.length - 1, 3));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const displayCategory = category ? category.charAt(0).toUpperCase() + category.slice(1) : "Latest";
  const currentCategoryData = newsData.categories[category] || [];
  const mainStory = newsData.latest[0] || {};

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Check if both latest and category data are empty
  if (newsData.latest.length === 0 && currentCategoryData.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h2 className="md:text-2xl text-sm font-semibold text-gray-800 mb-4">
          No News has been Published to this Category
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
    <div className="min-h-screen mt-4 md:px-16 p-0 lg:p-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{displayCategory.toUpperCase()}</h1>
        <p className="text-gray-600 mb-6">
          {category
            ? `Latest reports and in-depth analysis, because ${displayCategory.toLowerCase()} matters.`
            : "Top headlines and breaking news."}
        </p>

        {/* Mobile Layout */}
        <div className="md:hidden">
          <div className='ring-1 ring-gray-300 group rounded-lg p-4 bg-white shadow-md'>
            {mainStory.id && (
              <Link to={`/news/${encodeURIComponent(category)}/${mainStory.id}`}>
                <div className="bg-white rounded-lg overflow-hidden shadow-md mb-6 text-center relative">
                  {mainStory.trending && (
                    <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                  )}
                  <img src={mainStory.image} alt={mainStory.title} className="w-full group-hover:scale-110 object-top h-64 object-cover" />
                  <div className="p-4">
                    <h2 className="text-xl font-semibold text-gray-800 text-start line-clamp-3 mb-2">{mainStory.title}</h2>
                    <p className="text-sm text-gray-600 line-clamp-3 text-start article-content" dangerouslySetInnerHTML={{ __html: mainStory.description }}></p>
                    <div className='flex items-center justify-between w-full'>
                      <p className="text-xs text-gray-500 mt-2">{timeAgo(mainStory.date)}</p>
                      <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {mainStory?.user || 'Anonymous'}</p>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {newsData.latest.length > 1 && (
              <div className="relative">
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {newsData.latest.slice(1, Math.min(newsData.latest.length, 4)).map((item) => (
                      <div key={item.id} className="w-full flex-shrink-0">
                        <Link to={`/news/${encodeURIComponent(category)}/${item.id}`}>
                          <div className="bg-white rounded-lg overflow-hidden mx-2 relative">
                            {item.trending && (
                              <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                            )}
                            <img src={item.image} alt={item.title} className="w-full h-40 object-cover object-top" />
                            <div className="p-4">
                              <h3 className="text-lg font-semibold text-gray-800 text-clip line-clamp-2 mb-1">{item.title}</h3>
                              <div className='flex items-center justify-between w-full'>
                                <p className="text-xs text-gray-500 mt-2">{timeAgo(item.date)}</p>
                                <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {item?.user || 'Anonymous'}</p>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-transparent backdrop-blur-[10px] bg-opacity-5 text-black p-4 h-10 flex items-center justify-center rounded-full"
                  aria-label="Previous slide"
                >
                  &lt;
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 h-10 flex items-center justify-center p-4 backdrop-blur-[10px] bg-opacity-5 text-black rounded-full"
                  aria-label="Next slide"
                >
                  &gt;
                </button>
              </div>
            )}
          </div>

          {currentCategoryData.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-[#7a5515] pl-3">News</h2>
              {currentCategoryData.map((item) => (
                <Link to={`/news/${encodeURIComponent(category)}/${item.id}`} key={item.id}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-md relative">
                    {item.trending && (
                      <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                    )}
                    <img src={item.image} alt={item.title} className="w-full h-40 object-top object-cover" />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-800 mb-1 text-clip line-clamp-2">{item.title}</h3>
                      <p className="text-sm line-clamp-3 text-gray-600 article-content" dangerouslySetInnerHTML={{ __html: item?.description }}></p>
                      <div className='flex items-center justify-between w-full'>
                        <p className="text-xs text-gray-500 mt-2">{timeAgo(item.date)}</p>
                        <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {item?.user || 'Anonymous'}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Tab Layout (md to lg) */}
        <div className="md:block hidden lg:hidden">
          <div className="grid ring-1 ring-gray-300 rounded-lg p-4 bg-white shadow-md grid-cols-1 gap-6">
            {mainStory.id && (
              <Link to={`/news/${encodeURIComponent(category)}/${mainStory.id}`}>
                <div className="bg-white rounded-lg overflow-hidden shadow-md relative">
                  {mainStory.trending && (
                    <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                  )}
                  <img src={mainStory.image} alt={mainStory.title} className="w-full h-64 object-top object-cover" />
                  <div className="p-4">
                    <h2 className="text-xl font-semibold text-gray-800 line-clamp-2 mb-2">{mainStory.title}</h2>
                    <p className="text-sm line-clamp-3 text-gray-600 article-content" dangerouslySetInnerHTML={{ __html: mainStory.description }}></p>
                    <div className='flex items-center justify-between w-full'>
                      <p className="text-xs text-gray-500 mt-2">{timeAgo(mainStory.date)}</p>
                      <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {mainStory?.user || 'Anonymous'}</p>
                    </div>
                  </div>
                </div>
              </Link>
            )}
            {newsData.latest.length > 1 && (
              <div className="relative">
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {newsData.latest.slice(1, Math.min(newsData.latest.length, 4)).map((item) => (
                      <div key={item.id} className="w-full flex-shrink-0">
                        <Link to={`/news/${encodeURIComponent(category)}/${item.id}`}>
                          <div className="bg-white rounded-lg overflow-hidden mx-2 relative">
                            {item.trending && (
                              <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                            )}
                            <img src={item.image} alt={item.title} className="w-full h-40 object-cover object-top" />
                            <div className="p-4">
                              <h3 className="text-lg font-semibold text-gray-800 text-clip line-clamp-3 mb-1">{item.title}</h3>
                              <div className='flex items-center justify-between w-full'>
                                <p className="text-xs text-gray-500 mt-2">{timeAgo(item.date)}</p>
                                <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {item?.user || 'Anonymous'}</p>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-transparent backdrop-blur-[10px] bg-opacity-5 text-black p-4 h-10 flex items-center justify-center rounded-full"
                  aria-label="Previous slide"
                >
                  &lt;
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-transparent backdrop-blur-[10px] bg-opacity-5 text-black p-4 h-10 flex items-center justify-center rounded-full"
                  aria-label="Next slide"
                >
                  &gt;
                </button>
              </div>
            )}
          </div>
          {currentCategoryData.length > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentCategoryData.map((item) => (
                <Link to={`/news/${encodeURIComponent(category)}/${item.id}`} key={item.id}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-md relative">
                    {item.trending && (
                      <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                    )}
                    <img src={item.image} alt={item.title} className="w-full object-top h-40 object-cover" />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-800 mb-1 text-clip line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-1 article-content text-clip" dangerouslySetInnerHTML={{ __html: item.description }}></p>
                      <div className='flex items-center justify-between w-full'>
                        <p className="text-xs text-gray-500 mt-1">{timeAgo(item.date)}</p>
                        <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {item?.user || 'Anonymous'}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Layout (lg and above) */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {mainStory.id && (
              <div onClick={() => navigate(`/news/${encodeURIComponent(category)}/${mainStory.id}`)} className="col-span-2 cursor-pointer group row-span-2 bg-white rounded-lg overflow-hidden shadow-md relative">
                {mainStory.trending && (
                  <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                )}
                <img src={mainStory.image} alt={mainStory.title} className="w-full max-h-[82vh] object-top object-cover" />
                <div className="p-4 flex flex-col items-start justify-between">
                  <h2 className="text-2xl line clamp-2 font-semibold line-clamp-3 text-gray-800 mb-2 group-hover:underline">{mainStory.title}</h2>
                  <p className="text-sm text-gray-600 line-clamp-24 article-content" dangerouslySetInnerHTML={{ __html: mainStory.description }}></p>
                  <div className='flex w-full items-center justify-between'>
                    <p className="text-xs line-clamp-4 bottom-0 text-gray-500 mt-2">{timeAgo(mainStory.date)}</p>
                    <p className="text-xs md:text-sm xl:text-md font-semibold text-[#7a5515]"> ~ {mainStory?.user || 'Anonymous'}</p>
                  </div>
                </div>
              </div>
            )}
            {newsData.latest.length > 1 && (
              <div className="col-span-1">
                {newsData.latest.slice(1, Math.min(newsData.latest.length, 4)).map((item) => (
                  <Link to={`/news/${encodeURIComponent(category)}/${item.id}`} key={item.id}>
                    <div className="bg-white rounded-lg cursor-pointer group overflow-hidden shadow-md relative mb-4">
                      {item.trending && (
                        <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                      )}
                      <img src={item.image} alt={item.title} className="w-full h-40 object-cover object-top" />
                      <div className="p-4">
                        <h3 className="text-lg font-semibold group-hover:underline text-gray-800 mb-1">{item.title}</h3>
                        <div className='flex items-center justify-between w-full'>
                          <p className="text-xs text-gray-500 mt-2">{timeAgo(item.date)}</p>
                          <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {item?.user || 'Anonymous'}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
          {currentCategoryData.length > 0 && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold lg:mt-4 text-gray-800 border-l-4 border-[#7a5515] pl-3">News</h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentCategoryData.map((item) => (
                  <Link to={`/news/${encodeURIComponent(category)}/${item.id}`} key={item.id}>
                    <div className="bg-white rounded-lg group cursor-pointer overflow-hidden shadow-md relative">
                      {item.trending && (
                        <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg z-10">Trending</span>
                      )}
                      <img src={item.image} alt={item.title} className="w-full object-top h-44 object-cover" />
                      <div className="p-4">
                        <h3 className="text-lg font-semibold line-clamp-2 text-start group-hover:underline text-gray-800 mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-600 line-clamp-1 article-content" dangerouslySetInnerHTML={{ __html: item.description }}></p>
                        <div className='flex items-center justify-between'>
                          <p className="text-xs text-gray-500 mt-1">{timeAgo(item.date)}</p>
                          <p className="text-xs xl:text-md font-semibold text-[#7a5515]"> ~ {item?.user || 'Anonymous'}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <ul className="flex -mb-2 justify-center gap-3 text-gray-900 mt-8">
            <li>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="grid size-8 place-content-center rounded border border-gray-200 transition-colors hover:bg-gray-50 disabled:opacity-50 rtl:rotate-180"
                aria-label="Previous page"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </li>
            <li className="text-sm/8 font-medium tracking-widest">{currentPage}/{totalPages}</li>
            <li>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="grid size-8 place-content-center rounded border border-gray-200 transition-colors hover:bg-gray-50 disabled:opacity-50 rtl:rotate-180"
                aria-label="Next page"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default CategoryNewsPage;