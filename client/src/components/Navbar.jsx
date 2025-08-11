import React, { useEffect, useState, useRef } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../contextapi/AuthContext.jsx';
import { Link, useNavigate } from 'react-router-dom';

const newsData = {
  latest: [
    {
      id: 1,
      title: "Women's Basketball Semifinals Preview And Schedule",
      image: "https://vardaannews.com/wp-content/uploads/2025/05/breaking-news-design-template-70665f891baf9314344e211ce2db6a12_screen.jpg",
      date: "2h ago",
      description: "A preview of the upcoming women's basketball semifinals at the Olympics.",
    },
    {
      id: 2,
      title: "Boom, Snoop Dogg: Breaking Electrifies Paris 2024 Olympics",
      image: "https://plus.unsplash.com/premium_photo-1754378179456-9705fcfc7119?q=80&w=1932&auto=format&fit=crop",
      date: "3h ago",
      description: "Snoop Dogg brings electrifying energy to the Paris 2024 Olympics.",
    },
    {
      id: 3,
      title: "Small Story 2",
      image: "https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=1174&auto=format&fit=crop",
      date: "4h ago",
      description: "A brief update on recent events.",
    },
    {
      id: 4,
      title: "Small Story 3",
      image: "https://via.placeholder.com/400x250",
      date: "5h ago",
      description: "Another quick news snippet.",
    },
    {
      id: 5,
      title: "Small Story 4",
      image: "https://via.placeholder.com/400x250",
      date: "6h ago",
      description: "Latest developments in the news.",
    },
  ],
  categories: {
    "news/politics": [
      { id: 6, title: "Politics News 1", image: "https://via.placeholder.com/400x250", date: "1h ago", description: "Key political updates." },
      { id: 7, title: "Politics News 2", image: "https://via.placeholder.com/400x250", date: "3h ago", description: "Major policy changes discussed." },
      { id: 8, title: "Politics News 3", image: "https://via.placeholder.com/400x250", date: "5h ago", description: "Global political insights." },
    ],
    "movies & ott": [
      { id: 9, title: "OTT & Movies 1", image: "https://via.placeholder.com/400x250", date: "2h ago", description: "New releases on streaming platforms." },
      { id: 10, title: "OTT & Movies 2", image: "https://via.placeholder.com/400x250", date: "4h ago", description: "Movie industry trends." },
      { id: 11, title: "OTT & Movies 3", image: "https://via.placeholder.com/400x250", date: "6h ago", description: "Upcoming OTT series." },
    ],
    "sports": [
      { id: 12, title: "Sports News 1", image: "https://via.placeholder.com/400x250", date: "1h ago", description: "Latest sports highlights." },
      { id: 13, title: "Sports News 2", image: "https://via.placeholder.com/400x250", date: "2h ago", description: "Athlete spotlight." },
      { id: 14, title: "Sports News 3", image: "https://via.placeholder.com/400x250", date: "5h ago", description: "Game recaps and scores." },
    ],
    "fashion/lifestyle": [
      { id: 15, title: "Fashion & Lifestyle 1", image: "https://via.placeholder.com/400x250", date: "3h ago", description: "Top fashion trends." },
      { id: 16, title: "Fashion & Lifestyle 2", image: "https://via.placeholder.com/400x250", date: "5h ago", description: "Lifestyle tips and tricks." },
      { id: 17, title: "Fashion & Lifestyle 3", image: "https://via.placeholder.com/400x250", date: "7h ago", description: "Designer spotlight." },
    ],
    "business/finance": [
      { id: 18, title: "Finance & Business 1", image: "https://via.placeholder.com/400x250", date: "4h ago", description: "Market updates." },
      { id: 19, title: "Finance & Business 2", image: "https://via.placeholder.com/400x250", date: "6h ago", description: "Business strategies." },
      { id: 20, title: "Finance & Business 3", image: "https://via.placeholder.com/400x250", date: "8h ago", description: "Economic forecasts." },
    ],
  },
};

const Navbar = () => {
  const [hovered, setHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLargeScreenMenuOpen, setIsLargeScreenMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { isAuth, user, checkAuth, login, logout } = useContext(AuthContext);
  const userMenuRef = useRef(null);
  const modalRef = useRef(null);
  const largeScreenMenuRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleLargeScreenMenu = () => {
    setIsLargeScreenMenuOpen(!isLargeScreenMenuOpen);
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  const openModal = () => {
    setShowModal(true);
    setForm({ email: '', password: '' });
    setError('');
  };

  const closeModal = () => {
    setShowModal(false);
    setLoading(false);
    setError('');
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login({ email: form.email, password: form.password });
      setLoading(false);
      closeModal();
    } catch (err) {
      setLoading(false);
      setError('Something went wrong.');
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        closeModal();
      }
      if (largeScreenMenuRef.current && !largeScreenMenuRef.current.contains(event.target)) {
        setIsLargeScreenMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white fixed w-full z-50 shadow-sm">
      <div className="max-w-full mx-auto px-0 sm:px-4 md:px-2 lg:px-8 xl:px-4 py-4 flex justify-between items-center">
        <button
          className="lg:hidden order-first ml-2 mr-2 text-gray-600 focus:outline-none"
          onClick={toggleMenu}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
            />
          </svg>
        </button>
        <Link to={'/'}>
          <div className="h-10 w-52 flex items-center justify-center lg:w-64 overflow-hidden mx-auto xl:mx-18">
            <img
              src="/SM_new.png"
              className="h-full w-auto object-cover object-center mt-4 xl:mt-6 transform scale-700 md:scale-800 lg:scale-800 origin-center"
              alt=""
            />
          </div>
        </Link>
        <nav className="hidden lg:flex space-x-6">
          {Object.keys(newsData.categories).map((category) => (
            <Link
              to={`/${encodeURIComponent(category)}`}
              key={category}
              className="text-gray-600 hover:text-[#7a5515] capitalize text-[12px] lg:text-sm xl:text-lg font-medium"
            >
              {category}
            </Link>
          ))}
        </nav>
        <div className="flex items-center space-x-6 relative">
          {isAuth ? (
            <div ref={userMenuRef}>
              <button
                className="lg:px-4 lg:block hidden lg:py-2 p-2 rounded-full border-none cursor-pointer text-black font-semibold text-[10px] lg:text-[16px] transition-all duration-500 ease-linear"
                onClick={toggleUserMenu}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                {hovered ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={showUserMenu ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
                    />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={showUserMenu ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
                    />
                  </svg>
                )}
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 px-2 z-50">
                  <Link
                    to="/news/cms"
                    className="block px-4 py-2 text-sm text-gray-700 rounded-md hover:bg-[#7a5515] hover:text-white"
                    onClick={() => setShowUserMenu(false)}
                  >
                    News CMS
                  </Link>
                  <button
                    className="block w-full text-left px-4 rounded-md py-2 cursor-pointer text-sm text-gray-700 hover:bg-[#7a5515] hover:text-white"
                    onClick={() => {
                      logout();
                      navigate('/');
                      setShowUserMenu(false);
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="hidden lg:block ml-2 mr-2 text-gray-600 focus:outline-none"
              onClick={toggleLargeScreenMenu}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isLargeScreenMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
                />
              </svg>
            </button>
          )}
        </div>
      </div>
      {/* Mobile Sliding Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:hidden`}
      >
        <div className="flex justify-end p-4">
          <button className="text-gray-600 focus:outline-none" onClick={toggleMenu}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <nav className="flex flex-col p-2 space-y-2">
          {isAuth && (
            <div className="p-2">
              <h1 className="text-gray-600 font-semibold text-lg">{user.username}</h1>
              <hr className="border-2 bg-[#7a5515] border-[#7a5515]" />
            </div>
          )}
          {Object.keys(newsData.categories).map((category) => (
            <div
              key={category}
              className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
            >
              <Link
                onClick={toggleMenu}
                to={`/${encodeURIComponent(category)}`}
                className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
              >
                {category}
              </Link>
              <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
            </div>
          ))}
          {isAuth ? (
            <>
              <div
                className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
              >
                <Link
                  to="/news/cms"
                  className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                  onClick={toggleMenu}
                >
                  News CMS
                </Link>
                <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
              </div>
              <div
                className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
              >
                <button
                  className="text-gray-600 group-hover:text-white capitalize text-sm font-medium w-full text-left"
                  onClick={() => {
                    logout();
                    navigate('/');
                    toggleMenu();
                  }}
                >
                  Logout
                </button>
                <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
              </div>
            </>
          ) : (
            <div
              className="group bottom-0 absolute rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
            >
              <button
                onClick={() => {
                  openModal();
                  toggleMenu();
                }}
                className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
              >
                Login
              </button>
              <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
            </div>
          )}
        </nav>
      </div>
      {/* Large Screen Sliding Menu */}
      <div
        className={`fixed top-0 right-0 h-40 w-48 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isLargeScreenMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } hidden lg:block`}
      >
        <div className="flex justify-end p-4">
          <button className="text-gray-600 focus:outline-none" onClick={toggleLargeScreenMenu}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <nav className="flex flex-col p-2 space-y-2">
          {isAuth ? (
            <>
              <div className="p-2">
                <h1 className="text-gray-600 font-semibold text-lg">{user.username}</h1>
                <hr className="border-gray-300" />
              </div>
              <div
                className="group rounded-md bottom-0 absolute flex items-center justify-between transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
              >
                <Link
                  to="/news/cms"
                  className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                  onClick={toggleLargeScreenMenu}
                >
                  News CMS
                </Link>
                <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
              </div>
              <div
                className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
              >
                <button
                  className="text-gray-600 group-hover:text-white capitalize text-sm font-medium w-full text-left"
                  onClick={() => {
                    logout();
                    navigate('/');
                    toggleLargeScreenMenu();
                  }}
                >
                  Logout
                </button>
                <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
              </div>
            </>
          ) : (
            <div
              className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
            >
              <button
                onClick={() => {
                  openModal();
                  toggleLargeScreenMenu();
                }}
                className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
              >
                Login
              </button>
              <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
            </div>
          )}
        </nav>
      </div>
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-[2px] bg-opacity-30 z-40 lg:hidden"
          onClick={toggleMenu}
        ></div>
      )}
      {isLargeScreenMenuOpen && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-[2px] bg-opacity-30 z-40 hidden lg:block"
          onClick={toggleLargeScreenMenu}
        ></div>
      )}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-clip-text bg-opacity-40 backdrop-blur-[2px]"
        >
          <div
            ref={modalRef}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto p-8 relative animate-fade-in"
          >
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-2xl font-bold"
              onClick={closeModal}
            >
              &times;
            </button>
            <h2 className="text-2xl hover:bg-[#b67522] font-bold text-center mb-6 text-[#7a5515]">
              Login
            </h2>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7a5515]"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7a5515]"
                required
              />
              {error && <p className="text-[#7a5515] text-sm text-center">{error}</p>}
              <button
                type="submit"
                className={`w-full py-2 cursor-pointer rounded-lg bg-[#7a5515] text-white font-semibold shadow hover:bg-[#b67522] transition-all duration-200 ${
                  loading ? 'opacity-60 cursor-not-allowed' : ''
                }`}
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;