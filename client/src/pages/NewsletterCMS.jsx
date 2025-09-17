import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import RichTextEditor from '../components/RichTexteditor'; // Ensure the path is correct
import toast from 'react-hot-toast';
import { useContext } from 'react';
import { AuthContext } from '../contextapi/AuthContext';

const NewsletterCMS = () => {
  const [articleDetails, setArticleDetails] = useState({
    title: '',
    image: '',
    description: '',
    category: 'News/Politics',
    isTrending: false,
  });

  const [videoDetails, setVideoDetails] = useState({
    title: '',
    videoUrl: '',
  });

  const {user} = useContext(AuthContext)
  console.log("user",user)

  const [activeTab, setActiveTab] = useState('article'); // Tab state: 'article' or 'on-camera'
  const [selectedFile, setSelectedFile] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const categoryList = ['News/Politics', 'Movies & OTT', 'Sports', 'Fashion/Lifestyle', 'Business', 'Health/Fitness','Editorial'];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Update article details
  const updateArticleDetails = (event) => {
    const { name, value, type, checked } = event.target;
    const newValue = type === 'checkbox' ? checked : value;
    setArticleDetails((prev) => ({ ...prev, [name]: newValue }));
  };

  // Update video details
  const updateVideoDetails = (event) => {
    const { name, value } = event.target;
    setVideoDetails((prev) => ({ ...prev, [name]: value }));
  };

  // Handle description change from ReactQuill
  const handleDescriptionChange = (html) => {
    setArticleDetails((prev) => ({ ...prev, description: html }));
  };

  // Handle file or URL input for article image
const handleImageChange = (event) => {
  const file = event.target.files ? event.target.files[0] : null;
  const value = event.target.value;

  if (file) {
    // ✅ Validate type
    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      toast.error("Only PNG, JPG, or JPEG files are allowed!");
      return;
    }

    // ✅ Validate size
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB!");
      return;
    }

    // ✅ Use blob URL for preview
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }
    const blobUrl = URL.createObjectURL(file);
    setImagePreview(blobUrl);

    // ✅ Set selected file to send via FormData
    setSelectedFile(file);

    // Do NOT set articleDetails.image = "" here; backend will use req.file
    setArticleDetails((prev) => ({ ...prev, image: "" }));
  } else {
    // If user enters a URL instead of file
    setImagePreview(value);
    setArticleDetails((prev) => ({ ...prev, image: value }));
    setSelectedFile(null);
  }

  // ✅ Reset input so user can select same file again
  setTimeout(() => {
    if (event.target) event.target.value = "";
  }, 100);
};


  // Clear image or URL
const clearImage = () => {
  setArticleDetails((prev) => ({ ...prev, image: "" }));
  setSelectedFile(null);

  if (imagePreview && imagePreview.startsWith("blob:")) {
    URL.revokeObjectURL(imagePreview);
  }

  setImagePreview("");

  if (fileInputRef.current) {
    fileInputRef.current.value = null;
  }
};



  // Validate YouTube URL
  const isValidYouTubeUrl = (url) => {
    const regex = /^(https?:\/\/)?(www\.)?(youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/;
    return regex.test(url);
  };

  // Handle article form submission
  const handleArticleSubmit = async (event) => {
  event.preventDefault();

  // ✅ Validate required fields
  if (!articleDetails.title || !articleDetails.description || (!articleDetails.image && !selectedFile)) {
    toast.error('Please fill in title, description, and provide an image (file or URL)!');
    return;
  }

  setIsSubmitting(true);

  try {
    const formData = new FormData();
    formData.append('title', articleDetails.title);
    formData.append('description', articleDetails.description);
    formData.append('category', articleDetails.category);
    formData.append('isTrending', articleDetails.isTrending);

    // ✅ Send file if selected, else send image URL
    if (selectedFile) {
      formData.append('file', selectedFile);
    } else if (articleDetails.image) {
      formData.append('image', articleDetails.image);
    }

    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/upload`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      }
    );

    if (response.data) {
      // ✅ Reset state after successful submission
      setArticleDetails({
        title: '',
        image: '',
        description: '',
        category: 'News/Politics',
        isTrending: false,
      });
      setSelectedFile(null);
      setImagePreview('');
      if (fileInputRef.current) fileInputRef.current.value = null;

      toast.success(`Article published successfully! ID: ${response.data.data._id}`);
    }
  } catch (err) {
    console.error('Error:', err);
    toast.error('Failed to publish article. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};


  // Handle video form submission
  const handleVideoSubmit = async (event) => {
    event.preventDefault();

    if (!videoDetails.title || !videoDetails.videoUrl) {
      toast.error('Please fill in title and video URL!');
      return;
    }

    if (!isValidYouTubeUrl(videoDetails.videoUrl)) {
      toast.error('Please enter a valid YouTube URL!');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      title: videoDetails.title,
      videoUrl: videoDetails.videoUrl,
      user_id:user._id
    };

    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/news/new/post/on-camera`, payload, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
      });

      if (response.data) {
        setVideoDetails({ title: '', videoUrl: '' });
        toast.success(`Video published successfully!`);
      }
    } catch (err) {
      console.error('Error:', err);
      toast.error('Failed to publish video. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen mt-6 lg:px-20 xl:px-28 bg-gradient-to-br from-gray-50 to-gray-100 flex">
      <main className="flex-1 p-6">
        <header className="bg-white shadow-md p-4 rounded-lg mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">News CMS</h1>
          <button
            onClick={() => navigate(`/dashboard/${encodeURIComponent('news/politics')}`)}
            className="cursor-pointer rounded-xl px-2 text-[#7a5515] hover:bg-transparent hover:border-2 hover:border-[#7a5515]"
          >
            Dashboard
          </button>
          <div className="text-gray-600 md:block hidden text-sm">
            Last updated: {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
          </div>
        </header>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex border-b border-gray-200 mb-6">
            <button
              className={`px-4 py-2 text-lg font-semibold transition-colors duration-200 ${
                activeTab === 'article'
                  ? 'border-b-2 border-amber-800 text-amber-800'
                  : 'text-gray-600 hover:text-amber-800'
              }`}
              onClick={() => setActiveTab('article')}
              disabled={isSubmitting}
            >
              Article
            </button>
            <button
              className={`px-4 py-2 text-lg font-semibold transition-colors duration-200 ${
                activeTab === 'on-camera'
                  ? 'border-b-2 border-amber-800 text-amber-800'
                  : 'text-gray-600 hover:text-amber-800'
              }`}
              onClick={() => setActiveTab('on-camera')}
              disabled={isSubmitting}
            >
              On-Camera
            </button>
          </div>

          {activeTab === 'article' && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-700 mb-5">Create New Article</h2>
              <form onSubmit={handleArticleSubmit} encType="multipart/form-data">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="title"
                      value={articleDetails.title}
                      onChange={updateArticleDetails}
                      placeholder="Enter article title"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      disabled={isSubmitting}
                    />
                    <div className="space-y-2">
                      <input
                        type="text"
                        name="image"
                        value={articleDetails.image}
                        onChange={handleImageChange}
                        placeholder="Paste image URL or leave blank for upload"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        disabled={isSubmitting}
                      />
                      <div className="relative w-full mb-4">
                        <label
                          htmlFor="imageUpload"
                          className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors duration-300 cursor-pointer flex flex-col items-center justify-center text-center shadow-md hover:shadow-lg"
                        >
                          <svg
                            className="w-10 h-10 text-gray-400 mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <p className="text-gray-600 font-medium">Drag and drop or click to upload image</p>
                          <p className="text-xs text-gray-400">PNG, JPG, JPEG (max 5MB)</p>
                        </label>
                        <input
                          id="imageUpload"
                          type="file"
                          accept="image/png, image/jpeg, image/jpg"
                          onChange={handleImageChange}
                          className="hidden"
                          disabled={isSubmitting}
                          ref={fileInputRef}
                        />
                        {imagePreview && (
                          <div className="mt-2 flex items-center justify-between">
                            <img
                              src={imagePreview}
                              alt="Selected Preview"
                              className="w-48 h-auto rounded-lg shadow-md"
                            />
                            <button
                              type="button"
                              onClick={clearImage}
                              className="text-[#7a5515] hover:text-white hover:bg-[#b67522] text-sm"
                              disabled={isSubmitting}
                            >
                              Clear
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <RichTextEditor
                      value={articleDetails.description}
                      onChange={handleDescriptionChange}
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="relative w-full">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        className="w-full p-3 cursor-pointer border border-gray-200 rounded-lg bg-white text-gray-800 font-semibold text-lg focus:ring-2 focus:ring-amber-800 focus:border-amber-800 shadow-sm hover:shadow-md transition-all"
                      >
                        {articleDetails.category || 'Select category'}
                      </button>
                      {dropdownOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-40"
                            onClick={() => setDropdownOpen(false)}
                          ></div>
                          <div className="absolute left-0 mt-2 w-full max-h-60 overflow-y-auto bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                            {categoryList.map((cat) => (
                              <div
                                key={cat}
                                onClick={() => {
                                  updateArticleDetails({ target: { name: 'category', value: cat } });
                                  setDropdownOpen(false);
                                }}
                                className={`p-3 text-gray-800 font-medium text-base cursor-pointer hover:bg-amber-50 transition-all ${
                                  articleDetails.category === cat ? 'border-l-3 border-[#7a5515] bg-amber-100' : ''
                                }`}
                              >
                                {cat}
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                    <label className="flex cursor-pointer items-center space-x-3">
                      <input
                        type="checkbox"
                        name="isTrending"
                        checked={articleDetails.isTrending}
                        onChange={updateArticleDetails}
                        className="w-5 h-5 cursor-pointer text-blue-600 focus:ring-blue-500"
                        disabled={isSubmitting}
                      />
                      <span className="text-gray-700">Mark as Trending</span>
                    </label>
                    <button
                      type="submit"
                      className={`w-full p-3 rounded-lg transition duration-200 ${
                        isSubmitting
                          ? 'bg-[#7a5515] text-white cursor-not-allowed'
                          : 'bg-[#b67522] text-white hover:bg-[#7a5515]'
                      }`}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Publishing...' : 'Publish Article'}
                    </button>
                    <p className="text-gray-500 text-sm">
                      Published Date: {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                    </p>
                  </div>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'on-camera' && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-700 mb-5">Create On-Camera Video</h2>
              <form onSubmit={handleVideoSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="title"
                      value={videoDetails.title}
                      onChange={updateVideoDetails}
                      placeholder="Enter video title"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      disabled={isSubmitting}
                    />
                    <input
                      type="text"
                      name="videoUrl"
                      value={videoDetails.videoUrl}
                      onChange={updateVideoDetails}
                      placeholder="Paste YouTube video URL (e.g., https://www.youtube.com/watch?v=...)"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      disabled={isSubmitting}
                    />
                    {videoDetails.videoUrl && isValidYouTubeUrl(videoDetails.videoUrl) && (
                      <div className="mt-2">
                        <div className="aspect-video w-full">
                          <iframe
                            src={videoDetails.videoUrl.replace('watch?v=', 'embed/')}
                            title="Video Preview"
                            className="w-full h-full rounded-lg shadow-md"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <button
                      type="submit"
                      className={`w-full p-3 rounded-lg transition duration-200 ${
                        isSubmitting
                          ? 'bg-[#7a5515] text-white cursor-not-allowed'
                          : 'bg-[#b67522] text-white hover:bg-[#7a5515]'
                      }`}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Publishing...' : 'Publish Video'}
                    </button>
                    <p className="text-gray-500 text-sm">
                      Published Date: {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                    </p>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default NewsletterCMS;