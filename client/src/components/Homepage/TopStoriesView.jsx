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

// Helper to calculate time ago
const getTimeAgo = (dateString) => {
  const now = new Date();
  const date = new Date(dateString);
  const diff = Math.floor((now - date) / 1000); // in seconds

  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h ago`;
  if (hours > 0) return `${hours}h ${minutes}m ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return `Just now`;
};

const TopStoriesView = ({ newsData }) => {
  const topStories = newsData.topStories || [];
  const categoryNews = newsData.categoryNews || {};

  const navigate = useNavigate();

  const generateSlug = (text = '') => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // replace spaces/symbols with -
    .replace(/^-+|-+$/g, ''); // trim leading/trailing dashes
};

  const latestStory = topStories[0];
  const smallStories = topStories.slice(1, 4);

  const renderSmallItem = (item, imageSize = "w-28 h-28") => (
    <div
      onClick={() =>
        navigate(
          `/news/${encodeURIComponent(item.category)}/${encodeURIComponent(
            item.title
          )}/${item._id}`
        )
      }
      key={item._id}
      className="flex flex-col h-20 justify-between cursor-pointer"
    >
      <div className="flex gap-2">
        <img
          src={item.image}
          alt={item.title}
          className={`${imageSize} object-cover rounded flex-shrink-0`}
        />
        <div className="flex-1 flex flex-col justify-between">
          <h4 className="font-semibold text-sm line-clamp-1">{item.title}</h4>
          <p
            className="text-xs text-gray-700 line-clamp-3"
            dangerouslySetInnerHTML={{
              __html: item.description.slice(0, 80) + "...",
            }}
          />
          <div className="text-gray-500 text-xs flex justify-between">
            <span>{getTimeAgo(item.createdAt)}</span>
            <span>{item.user_id.username}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="top-stories-view space-y-4">
      {/* Latest Story */}
      {latestStory && (
        <div
          onClick={() =>
            navigate(
              `/news/${encodeURIComponent(latestStory.category)}/${generateSlug(
                latestStory.title
              )}/${latestStory._id}`
            )
          }
          className="latest-story shadow-md rounded-md p-2 cursor-pointer"
        >
          <img
            src={latestStory.image}
            alt={latestStory.title}
            className="w-full h-64 object-cover rounded-lg"
          />
          <h2 className="text-lg font-semibold mt-2 line-clamp-2">
            {latestStory.title}
          </h2>
          <div className="text-gray-500 text-xs flex justify-between">
            <span className="text-[#7a5515] font-sans font-semibold">{getTimeAgo(latestStory.createdAt)}</span>
            <span className="text-[#7a5515] font-semibold">~{latestStory.user_id.username}</span>
          </div>
        </div>
      )}

      {/* Small Stories Section */}
{smallStories.length > 0 && (
  <div className="flex flex-col gap-2">
    {smallStories.map((story) => (
      <div
        key={story._id}
        className="flex gap-2 items-start border-b border-zinc-200 pb-2 cursor-pointer"
        onClick={() =>
          navigate(
            `/news/${encodeURIComponent(story.category)}/${generateSlug(
              story.title
            )}/${story._id}`
          )
        }
      >
        {/* Image */}
        <img
          src={story.image}
          alt={story.title}
          className="w-24 h-20 object-cover rounded-md flex-shrink-0"
        />

        {/* Text Content */}
        <div className="flex flex-col justify-between h-20 flex-1">
          <div>
            <h3 className="font-semibold text-sm line-clamp-1">{story.title}</h3>
            <p
              className="text-xs text-gray-700 line-clamp-2"
              dangerouslySetInnerHTML={{
                __html: story.description.slice(0, 80) + "...",
              }}
            />
          </div>
          <div className="text-gray-500 text-[11px] flex justify-between">
            <span className="text-[#7a5515] font-sans font-semibold">{getTimeAgo(story.createdAt)}</span>
            <span className="text-[#7a5515] font-semibold">~{story.user_id.username}</span>
          </div>
        </div>
      </div>
    ))}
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
              <h2 className="text-md border-b-4 border-[#7a5515] font-semibold">
                {category}
              </h2>
              {newsItems.length > 4 && (
                <button
                  onClick={() =>
                    navigate(`/${encodeURIComponent(category.toLowerCase())}`)
                  }
                  className="text-[#7a5515] text-sm hover:underline"
                >
                  View More
                </button>
              )}
            </div>

            {/* First big item */}
            <div
              onClick={() =>
                navigate(
                  `/news/${encodeURIComponent(firstItem.category)}/${generateSlug(
                    firstItem.title
                  )}/${firstItem._id}`
                )
              }
              className="first-item shadow-md p-2 rounded-md cursor-pointer"
            >
              <img
                src={firstItem.image}
                alt={firstItem.title}
                className="w-full h-60 object-cover rounded-lg"
              />
              <h3 className="text-sm font-semibold mt-2 line-clamp-2">
                {firstItem.title}
              </h3>
              <div className="text-gray-500 text-xs flex justify-between">
                <span className="text-[#7a5515] font-sans font-semibold">{getTimeAgo(firstItem.createdAt)}</span>
                <span className="text-[#7a5515] font-semibold">~{firstItem.user_id.username}</span>
              </div>
            </div>

            {/* Remaining small items */}
            {remainingItems.length > 0 && (
  <div className="flex flex-col gap-2">
    {remainingItems.map((item) => (
      <div
        key={item._id}
        className="flex gap-2 items-start border-b border-zinc-200 pb-2 cursor-pointer"
        onClick={() =>
          navigate(
            `/news/${encodeURIComponent(item.category)}/${generateSlug(
              item.title
            )}/${item._id}`
          )
        }
      >
        {/* Image */}
        <img
          src={item.image}
          alt={item.title}
          className="w-24 h-20 object-cover rounded-md flex-shrink-0"
        />

        {/* Text Content */}
        <div className="flex flex-col justify-between h-20 flex-1">
          <div>
            <h4 className="font-semibold text-sm line-clamp-1">{item.title}</h4>
            <p
              className="text-xs text-gray-700 line-clamp-2"
              dangerouslySetInnerHTML={{
                __html: item.description.slice(0, 80) + "...",
              }}
            />
          </div>
          <div className="text-gray-500 text-[11px] flex justify-between">
            <span className="text-[#7a5515] font-sans font-semibold">{getTimeAgo(item.createdAt)}</span>
            <span className="text-[#7a5515] font-semibold">~{item.user_id.username}</span>
          </div>
        </div>
      </div>
    ))}
  </div>
)}
          </div>
        );
      })}
    </div>
  );
};

export default TopStoriesView;
