import React, { useState, useContext, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../contextapi/AuthContext.jsx';
import axios from 'axios';
import { Trash2, Edit } from 'lucide-react';
import RichTextEditor from '../components/RichTexteditor.jsx';
import 'react-quill/dist/quill.snow.css';

const Dashboard = () => {
  const { isAuth, news, editSubmit, deleteArticle, dashboardcategory } = useContext(AuthContext);
  const { category } = useParams();
  const validCategories = [
    'news/politics',
    'movies & ott',
    'sports',
    'fashion/lifestyle',
    'business & finance',
    'health/fitness',
    'editorial',
    'on-camera'
  ];
  const activeCategory = validCategories.includes(category) ? category : 'news/politics';
  const [newsItems, setNewsItems] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentNews, setCurrentNews] = useState(null);
  const [form, setForm] = useState({ 
    title: '', 
    image: '', 
    description: '', 
    url: '', 
    trending: false, 
    category: 'news/politics', 
    file: null 
  });
  const [error, setError] = useState('');
  const [fileError, setFileError] = useState('');

  const editModalRef = useRef(null);
  const deleteModalRef = useRef(null);

  // Fetch news for the active category
  useEffect(() => {
    dashboardcategory(activeCategory);
  }, [activeCategory]);

  // Update news items when news data changes
  useEffect(() => {
    setNewsItems(
      Array.isArray(news?.articles || news?.data)
        ? (news.articles || news?.data).map(item => ({
            ...item,
            category: item.category || activeCategory // Fallback to activeCategory if missing
          }))
        : []
    );
  }, [news, activeCategory]);

  // Time ago helper
  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Recent'; // Fallback for invalid dates
    const now = new Date();
    const diffMs = now - date;
    const seconds = Math.floor(diffMs / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 52) return `${weeks}w ago`;
    const years = Math.floor(days / 365);
    return `${years}y ago`;
  };

  // YouTube embed helper
  const getEmbedUrl = (url) => {
    if (!url) return '';
    const videoIdMatch = url.match(/(?:\?v=|\/embed\/|\.be\/)([a-zA-Z0-9_-]{11})/);
    if (!videoIdMatch) {
      console.warn(`Invalid YouTube URL: ${url}`);
      return '';
    }
    return `https://www.youtube.com/embed/${videoIdMatch[1]}`;
  };

  const openEditModal = (news) => {
    const isOnCamera = news.category === 'on-camera';
    setCurrentNews(news);
    setForm({ 
      title: news.title, 
      image: news.image || '', 
      description: news.description || '', 
      url: news.url || '', 
      trending: isOnCamera ? false : (news.trending || false), 
      category: news.category || activeCategory, 
      file: null 
    });
    setShowEditModal(true);
    setError('');
    setFileError('');
  };

  const openDeleteModal = (news) => {
    setCurrentNews(news);
    setShowDeleteModal(true);
    setError('');
  };

  const closeModal = () => {
    setShowEditModal(false);
    setShowDeleteModal(false);
    setCurrentNews(null);
    setForm({ title: '', image: '', description: '', url: '', trending: false, category: 'news/politics', file: null });
    setError('');
    setFileError('');
  };

  const handleClickOutside = (e, modalRef) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      closeModal();
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file' && files[0]) {
      if (files[0].size > 5000000) {
        setFileError('Image should not exceed 5MB.');
        setForm((prev) => ({ ...prev, file: null, image: prev.image }));
        return;
      }
      setFileError('');
      setForm((prev) => ({ ...prev, file: files[0], image: '' }));
    } else if (name === 'image') {
      setForm((prev) => ({ ...prev, image: value, file: null }));
      setFileError('');
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const handleDescriptionChange = (html) => {
    setForm((prev) => ({ ...prev, description: html }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const isDescriptionEmpty = form.description.replace(/<[^>]+>/g, '').trim() === '';
    const isOnCamera = form.category === 'on-camera';

    if (isOnCamera) {
      if (!form.title || !form.url) {
        setError('Please fill in title and video URL.');
        return;
      }
    } else {
      if (!form.title || (!form.image && !form.file) || isDescriptionEmpty || !form.category) {
        setError('Please fill in all fields.');
        return;
      }
    }
    if (fileError) return;

    try {
      const formData = new FormData();
      formData.append('_id', currentNews._id);
      formData.append('title', form.title);
      if (!isOnCamera) {
        formData.append('image', form.image);
        formData.append('description', form.description);
        formData.append('trending', form.trending);
      } else {
        formData.append('url', form.url);
        formData.append('trending', false); // Ensure trending is false for on-camera
      }
      formData.append('category', form.category.toLowerCase());
      if (form.file) formData.append('file', form.file);

      await editSubmit(currentNews._id, formData,form.category);

      setNewsItems((prev) =>
        prev.map((item) =>
          item._id === currentNews._id
            ? { ...item, ...form, image: form.file ? URL.createObjectURL(form.file) : form.image }
            : item
        )
      );
      closeModal();
    } catch (err) {
      console.log('Failed to update news.', err.message);
      setError('Failed to update news.');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteArticle(currentNews._id,form?.category);
      setNewsItems((prev) => prev.filter((item) => item._id !== currentNews._id));
      closeModal();
    } catch (err) {
      setError('Failed to delete news.');
    }
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-red-600 text-lg font-semibold">Please log in to access the dashboard.</p>
      </div>
    );
  }

  const renderNewsItems = () => {
    if (!newsItems.length) {
      console.warn(`No news items for category: ${activeCategory}`);
      return (
        <p className="text-gray-600 col-span-full text-center text-sm">
          No news for {activeCategory}.{' '}
          <Link to="/news/cms" className="underline text-[#7a5515] hover:text-zinc-800">
            Go to CMS to add
          </Link>
        </p>
      );
    }

    return newsItems.map((news) => {
      const isOnCamera = news.category === 'on-camera';
      const hasValidMedia = isOnCamera ? !!news?.url : !!news.image;

      if (!hasValidMedia) {
        console.warn(`Skipping card ${news._id}: Missing ${isOnCamera ? 'url' : 'image'}`);
        return null;
      }

      return (
        <div
          key={news._id}
          className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 min-w-0 max-w-full"
        >
          {isOnCamera ? (
            <div className="aspect-video w-full bg-gray-200">
              <iframe
                src={getEmbedUrl(news.url)}
                title={news.title}
                className="w-full h-full rounded"
                allowFullScreen
              />
            </div>
          ) : (
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-32 object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                console.warn('Image failed to load:', news.image);
              }}
            />
          )}
          <div className="p-3">
            <h3 className="text-base font-semibold text-gray-800 truncate">{news.title}</h3>
            <p className="text-xs text-gray-500 mt-1">
              {news.createdAt ? timeAgo(news.createdAt) : 'Recent'}
            </p>
            {!isOnCamera && (
              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                {news.description?.replace(/<[^>]+>/g, '') || 'No description'}
              </p>
            )}
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-gray-400 capitalize">{news.category}</span>
              {!isOnCamera && news.trending && (
                <span className="text-xs bg-[#7a5515] text-white px-1.5 py-0.5 rounded-full">
                  Trending
                </span>
              )}
            </div>
            <div className="flex justify-between mt-2">
              <button onClick={() => openEditModal(news)} className="p-1 text-[#7a5515] cursor-pointer" title="Edit">
                <Edit size={16} />
              </button>
              <button onClick={() => openDeleteModal(news)} className="p-1 text-red-600 cursor-pointer" title="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      );
    }).filter(Boolean);
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Dashboard</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {validCategories.map((cat) => (
            <Link
              key={cat}
              to={`/dashboard/${encodeURIComponent(cat)}`}
              onClick={() => dashboardcategory(cat)}
              className={`px-3 py-1 rounded-full text-sm font-medium capitalize transition-colors duration-200 ${
                activeCategory === cat
                  ? 'hover:bg-[#7a5515] text-[#7a5515] hover:text-white border-[#7a5515] border-2'
                  : 'bg-gray-200 text-gray-700 hover:bg-[#7a5515] hover:text-white'
              }`}
            >
              {cat.replace('/', ' / ')}
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-8">
          {renderNewsItems()}
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-40 backdrop-blur-sm"
          onClick={(e) => handleClickOutside(e, editModalRef)}
        >
          <div
            ref={editModalRef}
            className="bg-white rounded-lg shadow-lg w-full max-w-sm sm:max-w-md mx-4 max-h-[90vh] overflow-y-auto overflow-x-hidden p-6"
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-[#7a5515] text-xl font-bold"
              onClick={closeModal}
            >
              &times;
            </button>
            <h2 className="text-xl font-bold text-center mb-4 text-[#7a5515]">
              Edit News Item
            </h2>
            {form.category === 'on-camera' ? (
              <>
                {form.url && (
                  <div className="flex justify-center mb-4">
                    <iframe
                      src={getEmbedUrl(form.url)}
                      title="Video Preview"
                      className="w-full h-40 rounded"
                      allowFullScreen
                    />
                  </div>
                )}
                <form className="space-y-4" onSubmit={handleEditSubmit}>
                  <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#7a5515] text-sm"
                    maxLength={100}
                    required
                  />
                  <input
                    type="url"
                    name="url"
                    placeholder="Video URL (YouTube)"
                    value={form.url}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#7a5515] text-sm"
                    maxLength={200}
                    required
                  />
                  {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                  <div className="flex space-x-4 mt-4">
                    <button
                      type="submit"
                      className="w-full py-2 rounded-lg bg-[#7a5515] text-white font-semibold hover:bg-[#b67522]"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="w-full py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-red-600 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <>
                {(form.image || form.file) && (
                  <div className="flex justify-center mb-4">
                    <img
                      src={form.file ? URL.createObjectURL(form.file) : form.image}
                      alt="Preview"
                      className="h-16 w-auto max-w-full object-cover rounded"
                    />
                  </div>
                )}
                <form className="space-y-4" onSubmit={handleEditSubmit}>
                  <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#7a5515] text-sm"
                    maxLength={100}
                    required
                  />
                  <div className="space-y-1">
                    <label className="text-gray-700 text-sm font-medium">Image URL</label>
                    <input
                      type="text"
                      name="image"
                      placeholder="Image URL"
                      value={form.image}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#7a5515] text-sm"
                      maxLength={200}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-700 text-sm font-medium">Upload Image</label>
                    <input
                      type="file"
                      name="file"
                      accept="image/*"
                      onChange={handleChange}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#7a5515] text-sm"
                    />
                    {fileError && <p className="text-red-500 text-sm">{fileError}</p>}
                  </div>
                  <RichTextEditor value={form.description} onChange={handleDescriptionChange} />
                  <div className="flex items-center mt-12">
                    <input
                      type="checkbox"
                      name="trending"
                      checked={form.trending}
                      onChange={handleChange}
                      className="h-4 w-4  text-zinc-800 focus:ring-[#7a5515] border-gray-300 rounded"
                    />
                    <label className="ml-2 text-gray-700 text-sm">Is Trending</label>
                  </div>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#7a5515] text-sm"
                    required
                  >
                    {validCategories
                      .filter((cat) => cat !== 'on-camera')
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {cat.replace('/', ' / ')}
                        </option>
                      ))}
                  </select>
                  {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                  <div className="flex space-x-4 mt-4">
                    <button
                      type="submit"
                      className="w-full py-2 rounded-lg bg-[#7a5515] text-white font-semibold hover:bg-[#b67522]"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="w-full py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-red-600 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-40 backdrop-blur-sm"
          onClick={(e) => handleClickOutside(e, deleteModalRef)}
        >
          <div ref={deleteModalRef} className="bg-white rounded-lg shadow-lg w-full max-w-sm mx-4 p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-[#b67522] text-xl font-bold"
              onClick={closeModal}
            >
              &times;
            </button>
            <h2 className="text-xl font-bold text-center mb-4 text-red-600">Confirm Delete</h2>
            <p className="text-gray-700 text-center mb-6">
              Are you sure you want to delete "{currentNews?.title}"?
            </p>
            {error && <p className="text-red-600 text-sm text-center mb-4">{error}</p>}
            <div className="flex space-x-4">
              <button
                onClick={handleDelete}
                className="w-full py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700"
              >
                Yes
              </button>
              <button
                onClick={closeModal}
                className="w-full py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;