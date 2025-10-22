import React, { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contextapi/AuthContext";
import OnCameraSection from "../../components/OnCameraSection"; // Adjust path based on your project structure
import { useState } from "react";
import CategoryAd from "../CategoryAd";

export default function NewsPage() {
  const { getallnews, checkAuth, news } = useContext(AuthContext);
  const navigate = useNavigate();
  const [videos,setvideos] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0);
    setvideos(news?.oncameravideos)
  }, [news]);

  // Map backend category keys to display names
  const categoryDisplayNames = {
    "news/politics": "News/Politics",
    "movies & ott": "Movies & OTT",
    sports: "Sports",
    "fashion/lifestyle": "Fashion/Lifestyle",
    "business & finance": "Business & Finance",
    "health/fitness": "Health/Fitness",
    "editorial": "Editorial",
    "On Camera": "On Camera",
  };

  // Collect all trending news items (up to 5)
  const trendingNews = news?.trendingNews?.slice(0, 5) || [];

  const generateSlug = (text = '') => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // replace spaces/symbols with -
    .replace(/^-+|-+$/g, ''); // trim leading/trailing dashes
};

  const renderCategory = (categoryKey, articles) => {
    const displayName = categoryDisplayNames[categoryKey] || categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);

    // If no articles (nonTrending) for the category, show "No news" message
    if (!articles || articles.length === 0) {
      return (
        <div className="mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-amber-800 pl-3">
            {displayName}
          </h2>
          <p className="text-gray-600 mt-2">No news has been published for this category.</p>
        </div>
      );
    }

    return (
      <div className="mt-8">
        <CategoryAd/>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-amber-800 pl-3">
            {displayName}
          </h2>
          {articles.length > 3 && (
            <button
              className="text-sm cursor-pointer text-amber-800 hover:underline"
              onClick={() => {navigate(`/${encodeURIComponent(categoryKey.toLowerCase())}`) ; localStorage.setItem("option",categoryKey.toLowerCase().trim())}}
            >
              Show More
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {articles.slice(0, 3).map((article) => (
            <div
              key={article._id}
              className="bg-white rounded-lg mt-2 overflow-hidden group shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              onClick={() => navigate(`/news/${encodeURIComponent(categoryKey)}/${generateSlug(article.title)}/${article._id}`)}
            >
              <div className="w-full h-28 md:h-44 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500 ease-linear hover:scale-105"
                />
              </div>
              <div className="p-2">
                <h4 className="text-[12px] md:text-md group-hover:underline lg:text-lg font-semibold text-gray-800 line-clamp-2 text-clip mb-2">
                  {article.title}
                </h4>
                <div className="text-sm text-gray-600 lg:h-30 h-20 overflow-hidden line-clamp-4 lg:line-clamp-6 mb-2 article-content" dangerouslySetInnerHTML={{ __html: article.description }}></div>
                <div className="flex items-center justify-between w-full">
                  <p className="text-[8px] sm:text-xs text-gray-500">
                    {article.date || new Date(article.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-[8px] sm:text-xs font-semibold text-[#7a5515]">
                    ~ {article?.user_id?.username}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // If news is not yet loaded, show loading state
  if (!news?.trendingNews && !news?.nonTrendingByCategory) {
    return (
      <div className="min-h-screen cursor-progress flex w-full bg-transparent items-start mt-16 lg:mt-20 justify-center">
        <div className="grid md:grid-cols-3 gap-4 w-full p-4 lg:px-20">
          {/* Main Story Skeleton */}
          <div className="md:col-span-2 animate-pulse">
            <div className="h-64 md:h-96 bg-gray-300 rounded-lg mb-3"></div>
            <div className="h-6 w-3/4 bg-gray-300 rounded mb-2"></div>
            <div className="h-4 w-1/2 bg-gray-300 rounded mb-1"></div>
            <div className="h-3 w-1/4 bg-gray-300 rounded"></div>
          </div>

          {/* Smaller Stories Skeletons */}
          <div className="space-y-4 animate-pulse md:mt-0">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-32 h-28 bg-gray-300 rounded-md flex-shrink-0"></div>
                <div className="flex flex-col justify-between flex-1">
                  <div className="h-4 w-3/4 bg-gray-300 rounded mb-2 mt-2"></div>
                  <div className="h-3 w-full bg-gray-200 rounded mb-1"></div>
                  <div className="flex justify-between w-full">
                    <div className="h-3 w-1/4 bg-gray-300 rounded"></div>
                    <div className="h-3 w-1/6 bg-gray-300 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:flex hidden items-start w-[100vw] gap-10">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="md:col-span-2 w-64 animate-pulse">
                <div className="h-64 md:h-64 bg-gray-300 rounded-lg mb-3"></div>
                <div className="h-6 w-3/4 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 w-1/2 bg-gray-300 rounded mb-1"></div>
                <div className="h-3 w-1/4 bg-gray-300 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full hidden md:block bg-gray-100">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Stories */}
        {trendingNews.length > 0 ? (
          <div className="grid md:grid-cols-3 mt-4 gap-4 md:gap-6 bg-white p-4 rounded-lg shadow-md">
            {/* Main Story */}
            <div className="md:col-span-2">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">Top Stories</h1>
              <div
                className="relative overflow-hidden rounded-lg cursor-pointer"
                onClick={() => navigate(`/news/${encodeURIComponent(trendingNews[0].category)}/${generateSlug(trendingNews[0].title)}/${trendingNews[0]._id}`)}
              >
                <img
                  src={trendingNews[0].image}
                  alt={trendingNews[0].title}
                  className="w-full h-64 md:h-96 object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 rounded-b-lg">
                  <h2 className="text-base line-clamp-3 sm:line-clamp-4 md:text-2xl font-bold text-white">{trendingNews[0].title}</h2>
                  <div className="flex items-center justify-between w-full">
                    <p className="text-sm text-gray-200">
                      {trendingNews[0].date || new Date(trendingNews[0].createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-xs font-bold text-gray-200">~ {trendingNews[0]?.user_id?.username}</p>
                  </div>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-600 line-clamp-2 article-content" dangerouslySetInnerHTML={{ __html: trendingNews[0].description }}></div>
            </div>

            {/* Smaller Stories */}
            <div className="space-y-4 md:mt-8">
              {trendingNews.slice(1, 5).map((story, index, arr) => (
                <div key={story._id}>
                  <div
                    className="flex gap-3 group cursor-pointer justify-between"
                    onClick={() => navigate(`/news/${encodeURIComponent(story.category)}/${generateSlug(story.title)}/${story._id}`)}
                  >
                    <div className="block md:hidden mt-4 lg:block flex-shrink-0 w-32 group lg:w-32 h-20 lg:h-28 overflow-hidden rounded-md">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-all ease-linear duration-300 hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-between p-1 flex-1">
                      <h3 className="text-[12px] md:text-[16px] mt-2 group-hover:underline font-semibold text-gray-800 line-clamp-2">
                        {story.title}
                      </h3>
                      <div className="text-[12px] text-gray-600 line-clamp-2 mb-1 article-content" dangerouslySetInnerHTML={{ __html: story.description }}></div>
                      <div className="flex items-center gap-4 sm:gap-0 justify-between w-full">
                        <p className="text-[8px] md:text-[10px] lg:text-xs text-gray-500">
                          {story.date || new Date(story.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-[8px] md:text-[12px] lg:text-xs line-clamp-1 lg:line-clamp-none font-semibold text-[#7a5515]">
                          ~ {story?.user_id?.username}
                        </p>
                      </div>
                    </div>
                  </div>
                  {index < arr.length - 1 && <hr className="my-2 border-gray-200" />}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">Top Stories</h1>
            <p className="text-gray-600">No trending news available.</p>
          </div>
        )}

        {/* Categories */}
        {Object.keys(categoryDisplayNames).map((categoryKey) => {
          if (categoryKey === "On Camera") {
            return  <OnCameraSection videos={videos} navigate={navigate} />
          }
          return renderCategory(categoryKey, news.nonTrendingByCategory?.[categoryKey] || []);
        })}
      </div>
    </div>
  );
}