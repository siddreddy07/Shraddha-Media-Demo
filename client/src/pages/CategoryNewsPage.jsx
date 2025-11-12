import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import OnCamera from './OnCamera';
import { Helmet } from 'react-helmet-async';

const CategoryNewsPage = () => {
  const { category } = useParams();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [newsData, setNewsData] = useState({ latest: [], categories: {} });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false); // 🟢 Added
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // Format "time ago"
  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const generateSlug = (text = '') => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // replace spaces/symbols with -
    .replace(/^-+|-+$/g, ''); // trim leading/trailing dashes
};

  // 🟢 Reusable fetch function
  const fetchNews = async (page = 1) => {
    try {
      if (page === 1) setLoading(true);
      else setIsFetchingMore(true);

      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/news/news-category`, {
        params: { category, page, limit: 15 }
      });

      const data = response.data.data;

      if (page === 1) {
        setNewsData(data);
      } else {
        // Append new category data
        setNewsData((prev) => ({
          ...prev,
          categories: {
            ...prev.categories,
            [category]: [
              ...(prev.categories[category] || []),
              ...(data.categories?.[category] || [])
            ]
          }
        }));
      }

      setTotalPages(data.totalPages);
      setLoading(false);
      setIsFetchingMore(false);
    } catch (error) {
      console.error('Error fetching news:', error);
      setLoading(false);
      setIsFetchingMore(false);
    }
  };

  const CATEGORY_LIST = [
    {name:"sports",title:"Sports"},
    {name:"news",title:"News"},
    {name:"entertainment",title:"Entertainment"},
    {name:"lifestyle",title:"Lifestyle"},
    {name:"finance",title:"Finance"},
    {name:"health",title:"Health"},
    {name:"editorial",title:"Editorial"},
    {name:"oncamera",title:"On Camera"},
  ]

  const CateogryListName = CATEGORY_LIST.find(cat=> cat.name === category.toLowerCase().trim())
  console.log("Category :",category.toLowerCase().trim())
  console.log("Catefory list name :",CateogryListName)

  // 🟢 First load
  useEffect(() => {
    window.scrollTo(0, 0);
    setCurrentPage(1);
    fetchNews(1);
  }, [category]);

  // 🟢 Infinite Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 300 >=
          document.documentElement.scrollHeight &&
        !isFetchingMore &&
        currentPage < totalPages
      ) {
        setCurrentPage((prev) => prev + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage, totalPages, isFetchingMore]);

  // 🟢 Fetch next page when currentPage updates
  useEffect(() => {
    if (currentPage > 1) fetchNews(currentPage);
  }, [currentPage]);

  // --- Slide logic ---
  useEffect(() => {
    if (newsData.latest.length > 1 && window.innerWidth < 1024) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % Math.max(1, newsData.latest.length - 1));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [newsData.latest]);

  const totalSlides = Math.max(1, newsData.latest.length - 1);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  const handleTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const handleTouchMove = (e) => (touchEndX.current = e.touches[0].clientX);
  const handleTouchEnd = () => {
    if (touchStartX.current && touchEndX.current) {
      const diffX = touchStartX.current - touchEndX.current;
      if (diffX > 50) nextSlide();
      else if (diffX < -50) prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const displayCategory = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Latest';
  const currentCategoryData = category === 'on camera'
    ? newsData?.data?.articles || []
    : newsData?.categories?.[category] || [];
  const mainStory = newsData.latest[0] || {};

  // --- Loading skeleton (unchanged) ---
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-2 mb-6">
            <div className="h-10 w-1/2 bg-gray-300 rounded animate-pulse" />
            <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="col-span-1 md:col-span-2 h-64 bg-gray-300 rounded-lg animate-pulse" />
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-52 bg-gray-300 rounded-lg animate-pulse" />
            ))}
          </div>
          <div className="flex justify-center gap-3 mt-8">
            <div className="h-8 w-8 bg-gray-300 rounded animate-pulse" />
            <div className="h-8 w-12 bg-gray-300 rounded animate-pulse" />
            <div className="h-8 w-8 bg-gray-300 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (newsData.latest.length === 0 && currentCategoryData.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
          No News Available for this Category
        </h2>
        <Link to="/" className="text-blue-600 hover:underline text-lg font-medium">
          Go to Homepage
        </Link>
      </div>
    );
  }

  if (category === 'on camera') {
    return (
      <OnCamera
        latest={newsData.latest}
        currentSlide={currentSlide}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
        categories={newsData.categories}
        currentPage={currentPage}
        totalPages={totalPages}
      />
    );
  }


  // ✅ SEO + JSON-LD for Category Page
const siteName = "ShraddhaMedia"; // ← replace with your site’s name
const siteUrl = "https://shraddhamedia.com"; // ← replace with your real domain
const categoryTitle = displayCategory || "News";
const url = `${siteUrl}/category/${encodeURIComponent(category)}`;
const categoryDescription = `Explore the latest ${categoryTitle} articles and stories on ${siteName}.`;

const jsonLdCategory = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": `${categoryTitle} News`,
  "description": categoryDescription,
  "url": url,
  "numberOfItems": currentCategoryData.length,
  "itemListElement": currentCategoryData.map((article, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "url": `${siteUrl}/news/${encodeURIComponent(article.category)}/${generateSlug(article.title)}/${article._id}`,
    "name": article.title,
  })),
};


  // --- Your main layout ---
  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Helmet>
      <title>{`${categoryTitle} | ${siteName}`}</title>
      <meta name="description" content={categoryDescription} />
      <link rel="canonical" href={url} />

      {/* OpenGraph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={`${categoryTitle} | ${siteName}`} />
      <meta property="og:description" content={categoryDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${siteUrl}/default-category-image.jpg`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${categoryTitle} | ${siteName}`} />
      <meta name="twitter:description" content={categoryDescription} />
      <meta name="twitter:image" content={`${siteUrl}/default-category-image.jpg`} />

      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLdCategory)}
      </script>
    </Helmet>
      <h1 className="text-3xl mt-4 md:text-4xl font-bold text-gray-800 mb-2">{CateogryListName.title}</h1>
      <p className="text-gray-600 mb-6">
        {category ? `Latest reports and analysis on ${CateogryListName.title}.` : "Top headlines and breaking news."}
      </p>

      {/* Main story + sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {mainStory.id && (
          <Link to={`/news/${encodeURIComponent(category)}/${generateSlug(mainStory.title)}/${mainStory.id}`} className="col-span-1 lg:col-span-2">
            <div className="bg-white rounded-lg overflow-hidden shadow-md relative">
              {mainStory.trending && (
                <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg">Trending</span>
              )}
              <img src={mainStory.image} alt={mainStory.title} className="w-full h-64 lg:h-[70vh] xl:h-[60vh] 2xl:h-[30vh] object-cover object-top" />
              <div className="p-4">
                <h2 className="text-xl lg:text-2xl font-semibold text-gray-800 line-clamp-2 mb-2 hover:underline">{mainStory.title}</h2>
                <p className="text-sm text-gray-600 line-clamp-6 xl:line-clamp-10" dangerouslySetInnerHTML={{ __html: mainStory.description }}></p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-500">{timeAgo(mainStory.date)}</p>
                  <p className="text-xs font-semibold text-[#7a5515]">~ {mainStory?.user || 'Anonymous'}</p>
                </div>
              </div>
            </div>
          </Link>
        )}

        {newsData.latest.length > 1 && (
          <div className="flex flex-col">
            <div className="lg:hidden relative" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
              <div className="overflow-hidden">
                <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                  {newsData.latest.slice(1, 4).map((item) => (
                    <div key={item.id} className="w-full flex-shrink-0 px-2">
                      <Link to={`/news/${encodeURIComponent(category)}/${generateSlug(item.title)}/${item.id}`}>
                        <div className="bg-white rounded-lg overflow-hidden shadow-md relative">
                          {item.trending && (
                            <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg">Trending</span>
                          )}
                          <img src={item.image} alt={item.title} className="w-full h-40 object-cover object-top" />
                          <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-1 hover:underline">{item.title}</h3>
                            <div className="flex items-center justify-between">
                              <p className="text-xs text-gray-500">{timeAgo(item.date)}</p>
                              <p className="text-xs font-semibold text-[#7a5515]">~ {item?.user || 'Anonymous'}</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={prevSlide} className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full">&lt;</button>
              <button onClick={nextSlide} className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full">&gt;</button>
            </div>

            <div className="hidden lg:flex space-y-2 gap-2 flex-col">
              {newsData.latest.slice(1, 4).map((item) => (
                <Link to={`/news/${encodeURIComponent(category)}/${generateSlug(item.title)}/${item.id}`} key={item.id}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-md relative hover:shadow-lg transition-shadow">
                    {item.trending && (
                      <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg">Trending</span>
                    )}
                    <img src={item.image} alt={item.title} className="w-full h-40 object-cover object-top" />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-1 hover:underline">{item.title}</h3>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500">{timeAgo(item.date)}</p>
                        <p className="text-xs font-semibold text-[#7a5515]">~ {item?.user || 'Anonymous'}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {currentCategoryData.length > 0 && (
        <div className="mt-6">
          <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-[#7a5515] pl-3">{CateogryListName.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {currentCategoryData.map((item) => (
              <Link to={`/news/${encodeURIComponent(category)}/${generateSlug(item.title)}/${item.id}`} key={item.id}>
                <div className="bg-white rounded-lg overflow-hidden shadow-md relative hover:shadow-lg transition-shadow">
                  {item.trending && (
                    <span className="absolute top-0 left-0 bg-[#7a5515] text-white text-xs font-semibold px-2 py-1 rounded-br-lg">Trending</span>
                  )}
                  <img src={item.image} alt={item.title} className="w-full h-40 object-cover object-top" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-1 hover:underline">{item.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2" dangerouslySetInnerHTML={{ __html: item.description }}></p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-gray-500">{timeAgo(item.date)}</p>
                      <p className="text-xs font-semibold text-[#7a5515]">~ {item?.user || 'Anonymous'}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 🟢 Loader for infinite scroll */}
      {isFetchingMore ? (
        <div className="flex justify-center my-6">
          <p className="text-gray-500 text-sm">Loading more news...</p>
        </div>
      ) : <div
  className="flex justify-center my-4 -mb-4 cursor-pointer hover:text-[#7a5515] transition-colors"
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
>
  <p className="text-gray-500 text-sm">Scroll To Top...</p>
</div>

        }
    </div>
  );
};

export default CategoryNewsPage;
