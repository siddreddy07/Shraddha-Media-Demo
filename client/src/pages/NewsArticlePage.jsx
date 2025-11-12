import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronFirst } from 'lucide-react';
import ArticleContent from '../components/ArticleContent';
import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { MdOutlineFacebook } from "react-icons/md";
import { RiWhatsappFill } from "react-icons/ri";
import { AiTwotoneLike } from "react-icons/ai";
import { PiShareFat } from "react-icons/pi";
import ShareBar from '../components/ShareBar';
import { AuthContext } from '../contextapi/AuthContext';
import { Helmet } from 'react-helmet-async';

// Main component for the news article page
const NewsArticlePage = () => {
  // Get category and id from the URL (e.g., /news/Fashion%2FLifestyle/6895a91ce01dcde9ce07a48b)
  const { category, id } = useParams();
  const decodedCategory = decodeURIComponent(category);
  const url = window.location.href;

  // State to store article data, loading status, error, and text expansion
  const [currentarticle, setcurrentarticle] = useState(null);
  const [previousArticles, setPreviousArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  
    const {selectedOption,setSelectedOption,previousPath} = useContext(AuthContext)

  // Default article to show if the API fails
  const defaultArticle = {
    id: 'default',
    title: 'No Article Found',
    image: 'https://via.placeholder.com/400x250',
    description: 'Sorry, we could not load the article. Please try again later.',
    date: 'Just now',
    category: decodedCategory,
    user_id: { username: 'Anonymous' } // Updated to match expected structure
  };

  // Function to format date (e.g., "2025-08-08T08:15:00.000Z" -> "2h ago")
  const formatDate = (dateString) => {
    const now = new Date();
    const articleDate = new Date(dateString);
    const secondsDifference = Math.floor((now - articleDate) / 1000);

    if (secondsDifference < 60) return `${secondsDifference}s ago`;
    const minutes = Math.floor(secondsDifference / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const handleback = ()=>{

    navigate(-1)

  }

  // Function to trim text to ~700-800 characters at the last complete word
  const trimText = (text, maxLength = 800) => {
    if (text.length <= maxLength) return text;
    const trimmed = text.substring(0, maxLength);
    const lastSpace = trimmed.lastIndexOf(' ');
    return lastSpace > 0 ? trimmed.substring(0, lastSpace) + '...' : trimmed + '...';
  };

  // Fetch article data from the backend
  useEffect(() => {
    window.scrollTo(0, 0);
    const getArticle = async () => {
      try {
        setIsLoading(true);
        // Fetch data using only the id (adjust port if needed)
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/news/${id}`);
        const data = response.data;
        console.log(data);

        // Format the current article
        const formattedArticle = {
          id: data.currentarticle._id,
          title: data.currentarticle.title,
          image: data.currentarticle.image,
          description: data.currentarticle.description,
          date: formatDate(data.currentarticle.createdAt),
          category: data.currentarticle.category,
          user_id: data.currentarticle.user_id // Keep as object to match backend structure
        };

        console.log('Formatted Article:', formattedArticle);

        // Format previous articles, if they exist
        const formattedPreviousArticles = data.previousArticles
          ? data.previousArticles.map((article) => ({
              id: article._id,
              title: article.title,
              image: article.image,
              date: article.createdAt ? formatDate(article.createdAt) : 'Unknown time',
              category: data.currentarticle.category,
              user_id: article.user_id // Keep as object to match backend structure
            }))
          : [];

        setcurrentarticle(formattedArticle);
        setPreviousArticles(formattedPreviousArticles);
        setError(null);
      } catch (err) {
        setError('Could not load the article. Showing a fallback instead.');
        setcurrentarticle(defaultArticle);
        setPreviousArticles([]);
      } finally {
        setIsLoading(false);
      }
    };

    getArticle();
  }, [id]);

 console.log("Prev Path : ",previousPath)  


  useEffect(()=>{
    localStorage.setItem("option",category.toLowerCase().trim())
  },[category])

  // Toggle between short and full article text
  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const generateSlug = (text = '') => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // replace spaces/symbols with -
    .replace(/^-+|-+$/g, ''); // trim leading/trailing dashes
};

  const navigate = useNavigate();

  // Short version of the article text (700-800 characters)
  const shortText = currentarticle ? trimText(currentarticle.description, 800) : '';

  // Full version of the article text (complete description)
  const fullText = currentarticle ? currentarticle.description : '';

  // Check if "Read More" button should be shown
  const showReadMore = currentarticle && currentarticle.description.length > 800;

  // Show loading message while fetching data
  if (isLoading) {
    return (
      <div className="min-h-screen bg-transparent w-full flex items-center justify-center">

        <div className="min-h-screen w-full mt-10 animate-pulse">
  {/* Main container */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-24 py-8">
    {/* Grid for article and sidebar */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main article section */}
      <div className="lg:col-span-2 space-y-4">
        {/* Title / Back */}
        <div className="h-8 w-48 bg-gray-300 rounded"></div>

        {/* Main article card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden space-y-4">
          <div className="h-44 md:h-72 xl:h-[56vh] bg-gray-300 w-full rounded"></div>
          <div className="p-6 space-y-4">
            <div className="h-6 w-3/4 bg-gray-300 rounded"></div>
            <div className="flex justify-between gap-4">
              <div className="h-4 w-1/4 bg-gray-300 rounded"></div>
              <div className="h-4 w-1/6 bg-gray-300 rounded"></div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-gray-200 rounded"></div>
              <div className="h-3 w-full bg-gray-200 rounded"></div>
              <div className="h-3 w-5/6 bg-gray-200 rounded"></div>
              <div className="h-6 w-32 bg-gray-300 rounded mt-2"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar for previous articles */}
      <div className="lg:col-span-1 space-y-4">
        <div className="h-6 w-40 bg-gray-300 rounded mb-2"></div>

        {[1, 2, 3, 4].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden space-y-2">
            <div className="h-24 xl:h-28 w-full bg-gray-300 rounded"></div>
            <div className="p-4 space-y-2">
              <div className="h-4 w-5/6 bg-gray-300 rounded"></div>
              <div className="flex justify-between gap-2">
                <div className="h-3 w-1/3 bg-gray-200 rounded"></div>
                <div className="h-3 w-1/6 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>


      </div>
    );
  }


const seoTitle = currentarticle?.title
    ? `${currentarticle.title} | ${decodedCategory} | ShraddhaMedia`
    : 'News Article | ShraddhaMedia';
  const seoDescription = currentarticle?.description
    ? currentarticle.description.slice(0, 150)
    : 'Read the latest news and stories on YourSiteName.';
  const seoImage = currentarticle?.image || 'https://shraddhamedia.com/SM_black.png';


  const jsonLd = currentarticle && {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": currentarticle.title,
    "image": [seoImage],
    "datePublished": new Date().toISOString(),
    "author": {
      "@type": "Person",
      "name": currentarticle?.user_id?.username || "Anonymous"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ShraddhaMedia",
      "logo": {
        "@type": "ImageObject",
        "url": "https://shraddhamedia.com/SM_black.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    }
  };


  // Show the article page
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Main container */}

         <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <link rel="canonical" href={url} />

        {/* OpenGraph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:image" content={seoImage} />
        <meta property="og:url" content={url} />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        <meta name="twitter:image" content={seoImage} />

        {/* JSON-LD structured data */}
        {jsonLd && (
          <script type="application/ld+json">
            {JSON.stringify(jsonLd)}
          </script>
        )}
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-24 py-8">
        {/* Grid for article and sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main article section */}
          <div className="lg:col-span-2">
            <div className="font-bold text-[18px] md:text-lg xl:text-2xl flex items-center gap-2 text-2xl mt-8">
              <h1
                onClick={() => handleback() }
                className="text-[#7a5515] cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(-1);
                }}
              >
                Back
              </h1>{' '}
              | Read Now
            </div>
            <div className="bg-white mt-2 rounded-lg shadow-md overflow-hidden">
              <img
                src={currentarticle.image}
                alt={currentarticle.title}
                className="w-full h-44 md:h-72 object-top xl:h-[56vh] object-cover"
              />
              <div className="p-6">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                  {currentarticle.title}
                </h1>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-800 mb-4">Published: {currentarticle.date}</p>
                  <p className="text-xs md:text-sm xl:text-md font-semibold text-[#7a5515] mb-4">
                    ~ {currentarticle?.user_id?.username || 'Anonymous'}
                  </p>
                </div>
                <ShareBar url={url} title={currentarticle?.title}/>
                <div className="space-y-4">
                  <ArticleContent html={isExpanded ? fullText : shortText} />
                  {showReadMore && (
                    <button
                      onClick={toggleExpand}
                      className="text-[#b67522] cursor-pointer font-medium hover:underline focus:outline-none"
                    >
                      {isExpanded ? 'Read Less' : 'Read More'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar for previous articles */}
          <div className="lg:col-span-1">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 xl:mt-8 md:mt-8 -mt-2 mb-1 md:mb-2">
              More Articles
            </h2>
            {previousArticles.length > 0 ? (
              <div className="grid lg:grid-cols-1 grid-cols-1 sm:grid-cols-2 gap-4">
                {previousArticles.map((article) => (
                  <Link
                    to={`/news/${encodeURIComponent(article.category)}/${generateSlug(article.title)}/${article.id}`}
                    key={article.id}
                    className="block"
                  >
                    <div className="bg-white rounded-lg shadow-md cursor-pointer group overflow-hidden hover:shadow-lg transition-shadow duration-200">
                      <div className="w-full h-44 overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full group-hover:scale-105 transition-all ease-in-out duration-500 xl:object-top h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-800 group-hover:underline mb-1 line-clamp-3">
                          {article.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-gray-800 mb-4">Published: {article.date}</p>
                          <p className="text-xs md:text-sm xl:text-md font-semibold text-[#7a5515] mb-4">
                            ~ {article?.user_id?.username || 'Anonymous'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No more articles available in this category.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsArticlePage;