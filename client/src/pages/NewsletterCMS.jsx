import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import RichTextEditor from '../components/RichTexteditor'; // Ensure the path is correct
import toast from 'react-hot-toast';

// Component for creating new articles
const NewsletterCMS = () => {
  // Store article details
  const [articleDetails, setArticleDetails] = useState({
    title: '',
    image: '',
    description: '',
    category: 'News/Politics',
    isTrending: false,
  });

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Store selected file
  const [selectedFile, setSelectedFile] = useState(null);

  // Store image preview (data URL or URL)
  const [imagePreview, setImagePreview] = useState('');

  // Store loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ref for file input to clear it
  const fileInputRef = useRef(null);

  // List of categories
  const categoryList = ['News/Politics', 'Movies & OTT', 'Sports', 'Fashion/Lifestyle', 'Business'];

  // Update article details
  const updateArticleDetails = (event) => {
    const { name, value, type, checked } = event.target;
    const newValue = type === 'checkbox' ? checked : value;
    setArticleDetails((prev) => ({ ...prev, [name]: newValue }));
  };

  // Handle description change from ReactQuill
  const handleDescriptionChange = (html) => {
    setArticleDetails((prev) => ({ ...prev, description: html }));
  };

  // Handle file or URL input
  const handleImageChange = (event) => {
    const file = event.target.files ? event.target.files[0] : null;
    const value = event.target.value;
    if (file) {
      // Validate file type and size
      if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
        toast.error('Only PNG, JPG, or JPEG files are allowed!');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be under 5MB!');
        return;
      }
      // Generate preview for file
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setArticleDetails((prev) => ({ ...prev, image: '' }));
        setSelectedFile(file);
      };
      reader.readAsDataURL(file);
    } else {
      // Use URL for preview
      setImagePreview(value);
      setArticleDetails((prev) => ({ ...prev, image: value }));
      setSelectedFile(null);
    }
  };

  // Clear file or URL
  const clearImage = () => {
    setArticleDetails((prev) => ({ ...prev, image: '' }));
    setSelectedFile(null);
    setImagePreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validate required fields
    if (!articleDetails.title || !articleDetails.description || (!articleDetails.image && !selectedFile)) {
      toast.error('Please fill in title, description, and provide an image (file or URL)!');
      return;
    }

    setIsSubmitting(true); // Show loading

    // Create FormData
    const formData = new FormData();
    formData.append('title', articleDetails.title);
    formData.append('description', articleDetails.description);
    formData.append('category', articleDetails.category);
    formData.append('isTrending', articleDetails.isTrending);
    if (selectedFile) {
      formData.append('file', selectedFile); // Use 'file' for uploaded files
    } else {
      formData.append('image', articleDetails.image); // Use 'image' for URLs
    }

    try {
      // Send to backend
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      });

      console.log(response.data);

      if (response.data) {
        // Reset form
        setArticleDetails({
          title: '',
          image: '',
          description: '',
          category: 'News/Politics',
          isTrending: false,
        });
        setSelectedFile(null);
        setArticleDetails('')
        setImagePreview('');
        if (fileInputRef.current) {
          fileInputRef.current.value = null;
        }
        toast.success(`Article published successfully! ID: ${response.data.data._id}`);
      }
    } catch (err) {
      console.error('Error:', err);
      toast.error('Failed to publish article. Please try again.');
    } finally {
      setIsSubmitting(false); // Reset loading
    }
  };

  return (
    <div className="min-h-screen mt-6 lg:px-20 xl:px-28 bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Main content area */}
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

        {/* Add New Article Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-5">Create New Article</h2>
          <form onSubmit={handleSubmit} encType="multipart/form-data">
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
                    {/* Display image preview */}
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
                {/* Replace textarea with RichTextEditor */}
                <RichTextEditor
                  value={articleDetails.description}
                  onChange={handleDescriptionChange}
                />
              </div>
              <div className="space-y-4">
                <div className="relative w-full mb-4 group">
                  <select
                    name="category"
                    value={articleDetails.category}
                    onChange={updateArticleDetails}
                    className="w-full p-3 border border-gray-200 rounded-lg bg-white text-gray-800 font-semibold text-lg focus:ring-2 focus:ring-[#7a5515] focus:border-[#7a5515] appearance-none shadow-sm hover:shadow-md transition-all duration-300 ease-in-out"
                    disabled={isSubmitting}
                  >
                    {categoryList.map((cat) => (
                      <option
                        key={cat}
                        value={cat}
                        className="p-3 bg-gradient-to-r from-gray-50 to-white hover:bg-gradient-to-r hover:from-[#7a5515] hover:to-[#b67522] text-gray-900 hover:text-[#7a5515] font-medium text-base rounded-md m-1 transition-all duration-300"
                      >
                        {cat}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3">
                    <svg
                      className="w-5 h-5 text-gray-500 group-hover:text-indigo-600 transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="isTrending"
                    checked={articleDetails.isTrending}
                    onChange={updateArticleDetails}
                    className="w-5 h-5 text-blue-600 focus:ring-blue-500"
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
      </main>
    </div>
  );
};

export default NewsletterCMS;