import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  "News/Politics",
  "Movies & OTT",
  "Sports",
  "Fashion/Lifestyle",
  "Business & Finance",
  "Health/Fitness",
  "Editorial",
  "On Camera",
];

const TopStoriesView = ({ newsData }) => {
  const topStories = newsData.topStories || [];
  const categoryNews = newsData.categoryNews || {};

  const navigate = useNavigate()

  const latestStory = topStories[0];
  const smallStories = topStories.slice(1, 4);

  return (
    <div className="top-stories-view space-y-4">
      {/* Latest Story */}
      {latestStory && (
        <div onClick={()=> navigate(`/news/${encodeURIComponent(latestStory.category)}/${encodeURIComponent(latestStory.title)}/${latestStory._id}`)} className="latest-story border-b-2 border-zinc-300">
          <img
            src={latestStory.image}
            alt={latestStory.title}
            className="w-full h-64 object-cover rounded-lg"
          />
          <h2 className="text-lg font-semibold mt-2 line-clamp-2">
            {latestStory.title}
          </h2>
        </div>
      )}

      {/* Small Stories Section */}
      {smallStories.length > 0 && (
        <div className="flex gap-0.5">
          {/* Left column: small images */}
          <div className="flex flex-col gap-2 w-1/3 pr-2">
            {smallStories.map((story) => (
              <img
                key={story._id}
                src={story.image}
                alt={story.title}
                className="h-20 object-cover rounded cursor-pointer"
              />
            ))}
          </div>

          {/* Right column: title + truncated description */}
          <div  className="flex-1 flex flex-col gap-0.5 pl-2">
            {smallStories.map((story) => (
              <div onClick={()=> navigate(`/news/${encodeURIComponent(story.category)}/${encodeURIComponent(story.title)}/${story._id}`)}
                key={story._id}
                className="flex flex-col h-20 justify-between py-1"
              >
                <h3 className="font-semibold text-sm line-clamp-1">
                  {story.title}
                </h3>
                <p
                  className="text-xs line-clamp-3"
                  dangerouslySetInnerHTML={{
                    __html: story.description.slice(0, 80) + "...",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Sections */}
      {categories.map((category) => {
        const newsItems = categoryNews[category] || [];
        if (!newsItems.length) return null;

        const firstItem = newsItems[0];
        const remainingItems = newsItems.slice(1, 4);

        return (
          <div key={category} className="category-section space-y-2">
            {/* Category header with view more */}
            <div className="flex justify-between items-center">
              <h2 className="text-md border-b-4 border-[#7a5515] font-semibold">{category}</h2>
              {newsItems.length > 4 && (
                <button onClick={() => navigate(`/${encodeURIComponent(category.toLowerCase())}`)} className="text-[#7a5515] text-sm hover:underline">
                  View More
                </button>
              )}
            </div>

            {/* First big item */}
            <div onClick={()=> navigate(`/news/${encodeURIComponent(firstItem.category)}/${encodeURIComponent(firstItem.title)}/${firstItem._id}`)} className="first-item border-b-2 border-zinc-300">
              <img
                src={firstItem.image}
                alt={firstItem.title}
                className="w-full h-60 object-cover rounded-lg"
              />
              <h3 className="text-sm font-semibold mt-2 line-clamp-2">
                {firstItem.title}
              </h3>
            </div>

            {/* Remaining small items */}
            {remainingItems.length > 0 && (
              <div className="flex gap-0.5">
                {/* Left column: small images */}
                <div className="flex flex-col gap-2 w-1/3 pr-2">
                  {remainingItems.map((item) => (
                    <img
                      key={item._id}
                      src={item.image}
                      alt={item.title}
                      className="h-20 object-cover rounded cursor-pointer"
                    />
                  ))}
                </div>

                {/* Right column: title + truncated description */}
                <div className="flex-1 flex flex-col gap-2 pl-2">
                  {remainingItems.map((item) => (
                    <div onClick={()=> navigate(`/news/${encodeURIComponent(item.category)}/${encodeURIComponent(item.title)}/${item._id}`)}
                      key={item._id}
                      className="flex flex-col h-20 justify-between py-1"
                    >
                      <h4 className="font-semibold text-sm line-clamp-1">
                        {item.title}
                      </h4>
                      <p
                        className="text-xs line-clamp-3"
                        dangerouslySetInnerHTML={{
                          __html: item.description.slice(0, 80) + "...",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TopStoriesView;
