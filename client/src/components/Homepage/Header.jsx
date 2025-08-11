import React, { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contextapi/AuthContext";

export default function NewsPage() {
  const { getallnews, news } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    getallnews();
  }, []);

  // Map backend category keys to display names
  const categoryDisplayNames = {
    "news/politics": "News/Politics",
    "movies & ott": "Movies & Ott",
    sports: "Sports",
    "fashion/lifestyle": "Fashion/Lifestyle",
    "business & finance": "Business/Finance",
  };

  // Collect all trending news items (up to 5)
  const trendingNews = Object.keys(news?.data || {}).reduce((acc, category) => {
    if (news.data[category]?.trending) {
      return [...acc, { ...news.data[category].trending, category }];
    }
    return acc;
  }, []).slice(0, 5);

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
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-amber-800 pl-3">{displayName}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {articles.slice(0, 3).map((article) => (
            <div
              key={article._id}
              className="bg-white rounded-lg mt-2 overflow-hidden group shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              onClick={() => navigate(`/news/${encodeURIComponent(article.category)}/${article._id}`)}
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
                <p className="text-sm text-gray-600 line-clamp-2 mb-2">{article.description}</p>
                <p className="text-[10px] sm:text-xs text-gray-500">
                  {article.date || new Date(article.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // If news is not yet loaded, show loading state
  if (!news?.data) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Stories */}
        {trendingNews.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 bg-white p-4 rounded-lg shadow-md">
            {/* Main Story */}
            <div className="md:col-span-2">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">Top Stories</h1>
              <div
                className="relative overflow-hidden rounded-lg cursor-pointer"
                onClick={() => navigate(`/news/${encodeURIComponent(trendingNews[0].category)}/${trendingNews[0]._id}`)}
              >
                <img
                  src={trendingNews[0].image}
                  alt={trendingNews[0].title}
                  className="w-full h-64 md:h-96 object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 rounded-b-lg">
                  <h2 className="text-xl md:text-2xl font-bold text-white">{trendingNews[0].title}</h2>
                  <p className="text-sm text-gray-200">
                    {trendingNews[0].date || new Date(trendingNews[0].createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-600 line-clamp-2">{trendingNews[0].description}</p>
            </div>

            {/* Smaller Stories */}
            <div className="space-y-4 md:mt-8">
              {trendingNews.slice(1, 5).map((story, index, arr) => (
                <div key={story._id}>
                  <div
                    className="flex gap-3 group cursor-pointer justify-between"
                    onClick={() => navigate(`/news/${story.category}/${story._id}`)}
                  >
                    {/* Image - hidden on md (tablet), visible on mobile & lg+ */}
                    <div className="block md:hidden lg:block flex-shrink-0 w-32 group lg:w-32 h-20 lg:h-28 overflow-hidden rounded-md">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-all ease-linear duration-300 hover:scale-105"
                      />
                    </div>

                    {/* Text */}
                    <div className="flex flex-col justify-between p-1 flex-1">
                      <h3 className="text-sm md:text-base group-hover:underline font-semibold text-gray-800 line-clamp-2">
                        {story.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-1">{story.description}</p>
                      <p className="text-xs text-gray-500">
                        {story.date || new Date(story.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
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
        {Object.keys(categoryDisplayNames).map((categoryKey) => (
          renderCategory(categoryKey, news.data[categoryKey]?.nonTrending || [])
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-zinc-800 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          <p>&copy; 2025 Shraddha Media News Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}