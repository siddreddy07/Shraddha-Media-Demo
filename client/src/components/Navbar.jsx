import React, { useEffect, useState, useRef } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../contextapi/AuthContext.jsx';
import { Link, useNavigate, useParams } from 'react-router-dom';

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
      description: "LatestCommons in the news.",
    },
  ],
  categories: {
    "news/politics": [
      { id: 6, title: "Politics News 1", image: "https://via.placeholder.com/400x250", date: "1h ago", description: "Key political updates." },
      { id: 7, title: "Politics News 2", image: "https://via.placeholder.com/400x250", date: "3h ago", description: "Major policy changes discussed." },
      { id: 8, title: "Politics News 3", image: "https://via.placeholder.com/400x250", date: "5h ago", description: "Global political insights." },
    ],
    "movies & OTT": [
      { id: 9, title: "OTT & Movies 1", image: "https://via.placeholder.com/400x250", date: "2h ago", description: "New releases on streaming platforms." },
      { id: 10, title: "OTT & Movies 2", image: "https://via.placeholder.com/400x250", date: "4h ago", description: "Movie industry trends." },
      { id: 11, title: "OTT & Movies 3", image: "https://via.placeholder.com/400x250", date: "h ago", description: "Upcoming OTT series." },
    ],
    "sports": [
      { id: 12, title: "Sports News 1", image: "https://via.placeholder.com/400x250", date: "1h ago", description: "Sports highlights." },
      { id: 13, title: "Sports News 2", image: "https://via.placeholder.com/400x250", date: "2h ago", description: "Athlete spotlight." },
      { id: 14, title: "Sports News 3", image: "https://via.placeholder.com/400x250", date: "5h ago", description: "Game recaps and scores." },
    ],
    "fashion/lifestyle": [
      { id: 15, title: "Fashion & Lifestyle 1", image: "https://via.placeholder.com/400x250", date: "3h ago", description: "Top fashion trends." },
      { id: 16, title: "Fashion & Lifestyle 2", image: "https://via.placeholder.com/400x250", date: "5h ago", description: "Lifestyle tips and tricks." },
      { id: 17, title: "Fashion & Lifestyle 3", image: "https://via.placeholder.com/400x250", date: "7h ago", description: "Designer spotlight." },
    ],
    "business & finance": [
      { id: 18, title: "Finance & Business 1", image: "https://via.placeholder.com/400x250", date: "4h ago", description: "Market updates." },
      { id: 19, title: "Finance & Business 2", image: "https://via.placeholder.com/400x250", date: "6h ago", description: "Business strategies." },
      { id: 20, title: "Finance & Business 3", image: "https://via.placeholder.com/400x250", date: "8h ago", description: "Economic forecasts." },
    ],
    "Health/Fitness": [
      { id: 21, title: "Health & Fitness 1", image: "https://via.placeholder.com/400x250", date: "4h ago", description: "Market updates." },
      { id: 22, title: "Health & Fitness 2", image: "https://via.placeholder.com/400x250", date: "6h ago", description: "Business strategies." },
      { id: 23, title: "Health & Fitness 3", image: "https://via.placeholder.com/400x250", date: "8h ago", description: "Economic forecasts." },
    ],
    "Editorial": [
      { id: 24, title: "Editorial 1", image: "https://via.placeholder.com/400x250", date: "4h ago", description: "Market updates." },
      { id: 25, title: "Editorial 2", image: "https://via.placeholder.com/400x250", date: "6h ago", description: "Business strategies." },
      { id: 26, title: "Editorial 3", image: "https://via.placeholder.com/400x250", date: "8h ago", description: "Economic forecasts." },
    ],
    "On Camera": [
      { id: 27, title: "Editorial 1", image: "https://via.placeholder.com/400x250", date: "4h ago", description: "Market updates." },
      { id: 28, title: "Editorial 2", image: "https://via.placeholder.com/400x250", date: "6h ago", description: "Business strategies." },
      { id: 29, title: "Editorial 3", image: "https://via.placeholder.com/400x250", date: "8h ago", description: "Economic forecasts." },
    ],
  },
};

const Navbar = () => {
  const [hovered, setHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLargeScreenMenuOpen, setIsLargeScreenMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [timer, setTimer] = useState(60);
  const [userId, setUserId] = useState(null);
  const { isAuth, user, checkAuth,resendOtp, register, login, logout, verifyotp } = useContext(AuthContext);
  const navigate = useNavigate();
  // const [selectedoption,setselectedoption] = useState()
  const userMenuRef = useRef(null);
  const loginModalRef = useRef(null);
  const registerModalRef = useRef(null);
  const otpModalRef = useRef(null);
  const largeScreenMenuRef = useRef(null);
  const otpInputs = useRef([]);

  const {selectedOption,setSelectedOption} = useContext(AuthContext)


  const {category} = useParams()

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsLargeScreenMenuOpen(false); // Ensure large screen menu is closed
  };

  // Toggle large screen menu
  const toggleLargeScreenMenu = () => {
    setIsLargeScreenMenuOpen(!isLargeScreenMenuOpen);
    setIsMenuOpen(false); // Ensure mobile menu is closed
  };

  // Toggle user menu for authenticated users
  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  // Open login modal
  const openLoginModal = () => {
    console.log('Opening login modal');
    setShowLoginModal(true);
    setShowRegisterModal(false);
    setShowOTPModal(false);
    setForm({ username: '', email: '', password: '' });
    setError('');
  };

  // Open register modal
  const openRegisterModal = () => {
    console.log('Opening register modal');
    setShowRegisterModal(true);
    setShowLoginModal(false);
    setShowOTPModal(false);
    setForm({ username: '', email: '', password: '' });
    setError('');
  };

  // Open OTP modal
  const openOTPModal = () => {
    console.log('Opening OTP modal');
    setShowOTPModal(true);
    setShowRegisterModal(false);
    setShowLoginModal(false);
    setOtp(['', '', '', '', '', '']);
    setOtpError('');
    setTimer(60);
  };

  // Close all modals
  const closeModals = () => {
    console.log('Closing all modals');
    setShowLoginModal(false);
    setShowRegisterModal(false);
    setShowOTPModal(false);
    setLoading(false);
    setError('');
    setOtpError('');
  };

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle OTP input changes
  const handleOTPChange = (e, index) => {
    const newOtp = [...otp];
    const value = e.target.value.replace(/[^0-9]/g, '');
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      otpInputs.current[index + 1].focus();
    }
    if (!value && index > 0) {
      otpInputs.current[index - 1].focus();
    }
  };

  // Handle OTP paste
  const handleOTPPaste = (e) => {
    const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    const newOtp = ['', '', '', '', '', ''];
    for (let i = 0; i < Math.min(pastedData.length, 6); i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    if (pastedData.length === 6) {
      otpInputs.current[5].focus();
    }
  };

  // Handle login form submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login({ email: form.email, password: form.password });
      console.log('Login successful');
      setLoading(false);
      closeModals();
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      setLoading(false);
      setError(err.message || 'Login failed. Please try again.');
    }
  };

  // Handle register form submission
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await register({ username: form.username, email: form.email, password: form.password });
      if(response){
        console.log('Register response:', response);
        setUserId(response?._id);
        await checkAuth();
        openOTPModal();
        setLoading(false);
      }
      navigate('/')
      setLoading(false)
      setShowRegisterModal(false)
    } catch (err) {
      console.error('Registration error:', err);
      setLoading(false);
      setError(err.message || 'Registration failed. Please try again.');
    }
  };

  // Handle OTP form submission
  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setOtpError('Please enter a 6-digit OTP.');
      return;
    }
    setLoading(true);
    setOtpError('');
    try {
      const res = await verifyotp({userId , otp: otpValue});
      if(res){
        console.log('OTP verification successful');
        setLoading(false);
        closeModals();
        navigate('/');
      }

      else{
        setLoading(false)
          setError('Invalid OTP Try Again')
      }

    } catch (err) {
      console.error('OTP verification error:', err);
      setLoading(false);
      setOtpError(err.message || 'Invalid OTP. Please try again.');
      closeModals()
    }
  };

  // Handle OTP resend
  const handleResendOTP = async () => {
    setLoading(true);
    setOtpError('');
    setOtp(['', '', '', '', '', '']);
    setTimer(60);
    try {
      const response = await resendOtp({userId});
      console.log('Resend OTP response:', response);
      if (!response) {
        navigate('/')
        closeModals()
        throw new Error('No userId returned from resend OTP');
      }
      console.log("Response : ",response)
      setUserId(response?._id);
      setLoading(false);
    } catch (err) {
      console.error('Resend OTP error:', err);
      setLoading(false);
      setOtpError(err.message || 'Failed to resend OTP.');
      navigate('/')
      closeModals()
    }
  };

  // Handle clicks outside modals and menus
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (loginModalRef.current && !loginModalRef.current.contains(event.target)) {
        setShowLoginModal(false);
      }
      if (registerModalRef.current && !registerModalRef.current.contains(event.target)) {
        setShowRegisterModal(false);
      }
      if (otpModalRef.current && !otpModalRef.current.contains(event.target)) {
        setShowOTPModal(false);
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


  console.log("Category : ",category)
  
  useEffect(()=>{
    if (!category) {
      setSelectedOption('Top Stories')
       return };
   
    const saved = localStorage.getItem("option")
    const formatted = category.toLowerCase().trim();
    if(saved){
      if (saved !== formatted) {
        setSelectedOption(formatted);
      }
      else{
        setSelectedOption(saved)
      }
    }
    else{
      setSelectedOption(category)
    }
  }, [category])


console.log("Selected option",selectedOption)

  // Handle OTP timer
  useEffect(() => {
    let interval;
    if (showOTPModal && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showOTPModal, timer]);

  // Debug modal states
  useEffect(() => {
    console.log('Modal states:', { showLoginModal, showRegisterModal, showOTPModal });
  }, [showLoginModal, showRegisterModal, showOTPModal]);

  return (
    <header className="bg-white fixed w-full z-50 shadow-sm">
      <div className="max-w-full mx-auto px-0 sm:px-4 md:px-2 lg:px-8 xl:px-4 py-4 flex justify-between items-center">
        <button
          className="lg:hidden cursor-pointer order-first ml-2 mr-2 text-gray-600 focus:outline-none"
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
          <div className="h-10 md:w-52 w-64 cursor-pointer flex items-center justify-center ml-8 ml-mobile-lg ml-mobile-md ml-mobile-sm md:ml-54 lg:-ml-10 xl:-ml-0 lg:w-64 overflow-hidden mx-auto xl:mx-18">
            <img onClick={()=> {navigate('/'); localStorage.removeItem("option");setSelectedOption("home")}}
              src="/SM_black.png"
              className="h-full w-auto object-cover object-center mt-2 xl:mt-2 transform scale-550 md:scale-700 lg:scale-600 origin-center"
              alt="Logo"
            />
          </div>
        <nav className="hidden lg:flex space-x-6">
          {Object.keys(newsData.categories).map((category) => (
            <span
              onClick={() => {navigate(`/${encodeURIComponent(category.toLowerCase())}`);
              setSelectedOption(category.toLowerCase().trim());
              localStorage.setItem('option',category.toLowerCase().trim())
            }}
              key={category}
              className={` cursor-pointer hover:text-[#7a5515] ${selectedOption === category.toLowerCase() ? 'text-[#7a5515] underline font-semibold' : 'text-gray-600'} capitalize text-[12px] lg:text-sm xl:text-lg font-medium`}
            >
              {category}
            </span>
          ))}
        </nav>
        <div className="flex items-center space-x-4 relative">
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
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 px-2 z-60">
                  <p className='font-bold text-[#7a5515]'>
                    {user?.username}
                  </p>
                  <hr className='w-full bg-[#7a5515] mb-2 rounded-full'/>
                  
                  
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
              className="hidden cursor-pointer lg:block text-gray-600 focus:outline-none"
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
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-60 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:hidden`}
      >
        <div className="flex justify-end p-4">
          <button className="text-gray-600 cursor-pointer focus:outline-none" onClick={toggleMenu}>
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
              <h1 className="text-[#7a5515] font-semibold text-lg">{user?.username}</h1>
              <hr className="border-2 bg-[#7a5515] rounded-full border-[#7a5515]" />
            </div>
          )}
          <div className="space-y-2 hidden md:block">
            <h2 className="text-[#7a5515] font-bold text-sm md:text-lg px-2">
              Categories
              <hr className="bg-[#7a5515]" />
            </h2>
            {Object.keys(newsData.categories).map((category) => (
              <div
                key={category}
                className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
              >
                <Link
                  onClick={toggleMenu}
                  to={`/${encodeURIComponent(category.toLowerCase())}`}
                  className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                >
                  {category}
                </Link>
                <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
              </div>
            ))}
          </div>
          {/* <div className="space-y-2">
            <h2 className="text-[#7a5515] font-bold text-sm md:text-lg px-2">
              Pages
              <hr className="bg-[#7a5515]" />
            </h2>
            <div
              className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
            >
              <Link
                to="/about"
                className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                onClick={toggleMenu}
              >
                About
              </Link>
              <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
            </div>
            <div
              className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
            >
              <Link
                to="/contact"
                className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                onClick={toggleMenu}
              >
                Contact Us
              </Link>
              <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
            </div>
          </div> */}
          <div className="space-y-2">
            <h2 className="text-[#7a5515] font-bold text-sm md:text-lg px-2">
              Account
              <hr className="bg-[#7a5515] rounded-md" />
            </h2>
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
              <>
                <div
                onClick={() => {
                      openLoginModal();
                      toggleMenu();
                    }}
                  className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
                >
                  <button
                    
                    className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                  >
                    Login
                  </button>
                  <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
                </div>
                <div
                onClick={() => {
                      openRegisterModal();
                      toggleMenu();
                    }}
                  className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
                >
                  <button
                    
                    className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                  >
                    Register
                  </button>
                  <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
                </div>
              </>
            )}
          </div>
        </nav>
      </div>
      {/* Large Screen Sliding Menu */}
      <div
        ref={largeScreenMenuRef}
        className={`fixed top-0 right-0 w-48 bg-white shadow-lg z-60 transform transition-transform duration-300 ease-in-out ${
          isLargeScreenMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } hidden lg:block`}
      >
        <div className="flex justify-end p-4">
          <button className="text-gray-600 focus:outline-none cursor-pointer" onClick={toggleLargeScreenMenu}>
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
              <h1 className="text-gray-600 font-semibold text-lg">{user?.username}</h1>
              <hr className="border-gray-300" />
            </div>
          )}
          {/* <div className="space-y-2">
            <h2 className="text-[#7a5515] font-semibold text-sm px-2">
              Pages
              <hr className="bg-[#7a5515]" />
            </h2>
            <div
              className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
            >
              <Link
                to="/about"
                className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                onClick={toggleLargeScreenMenu}
              >
                About
              </Link>
              <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
            </div>
            <div
              className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
            >
              <Link
                to="/contact"
                className="text-gray-600 group-hover:text-white capitalize text-sm font-medium"
                onClick={toggleLargeScreenMenu}
              >
                Contact Us
              </Link>
              <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
            </div>
          </div> */}
          <div className="space-y-2">
            <h2 className="text-[#7a5515] font-semibold text-sm px-2">
              Account
              <hr className="bg-[#7a5515]" />
            </h2>
            {isAuth ? (
              <>
                <div
                  className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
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
                onClick={() => {
                      logout();
                      navigate('/');
                      toggleLargeScreenMenu();
                    }}
                  className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
                >
                  <button
                    className="text-gray-600 group-hover:text-white capitalize text-sm font-medium w-full text-left"
                    
                  >
                    Logout
                  </button>
                  <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
                </div>
              </>
            ) : (
              <>
                <div
                  className="group rounded-md transition-none duration-500 p-2 ease

-in-out group hover:bg-[#7a5515] cursor-pointer"
                >
                  <button
                    onClick={() => {
                      openLoginModal();
                      toggleLargeScreenMenu();
                    }}
                    className="text-gray-600 w-full cursor-pointer text-start group-hover:text-white capitalize text-sm font-medium"
                  >
                    Login
                  </button>
                  <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
                </div>
                <div
                  className="group rounded-md transition-none duration-500 p-2 ease-in-out group hover:bg-[#7a5515] cursor-pointer"
                >
                  <button
                    onClick={() => {
                      openRegisterModal();
                      toggleLargeScreenMenu();
                    }}
                    className="text-gray-600 text-start w-full cursor-pointer group-hover:text-white capitalize text-sm font-medium"
                  >
                    Register
                  </button>
                  <hr className="border-gray-300 transition-colors duration-300 group-hover:border-white" />
                </div>
              </>
            )}
          </div>
        </nav>
      </div>
      {/* Backdrop for Mobile Menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-[2px] bg-opacity-30 z-50 lg:hidden"
          onClick={toggleMenu}
        ></div>
      )}
      {/* Backdrop for Large Screen Menu */}
      {isLargeScreenMenuOpen && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-[2px] bg-opacity-30 z-50 hidden lg:block"
          onClick={toggleLargeScreenMenu}
        ></div>
      )}
      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-white bg-opacity-40 bg-clip-text backdrop-blur-[2px]">
          <div
            ref={loginModalRef}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto p-8 relative animate-fade-in"
          >
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-2xl font-bold"
              onClick={closeModals}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-center mb-6 text-[#7a5515]">
              Login
            </h2>
            <form onSubmit={handleLoginSubmit} className="space-y-5">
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
              <p className="text-center text-sm text-gray-600">
                New here?{' '}
                <button
                  type="button"
                  onClick={openRegisterModal}
                  className="text-[#7a5515] hover:underline"
                >
                  Register now
                </button>
              </p>
            </form>
          </div>
        </div>
      )}
      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-white bg-clip-text bg-opacity-40 backdrop-blur-[2px]">
          <div
            ref={registerModalRef}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto p-8 relative animate-fade-in"
          >
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-2xl font-bold"
              onClick={closeModals}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-center mb-6 text-[#7a5515]">
              Register
            </h2>
            <form onSubmit={handleRegisterSubmit} className="space-y-5">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7a5515]"
                required
              />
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
                {loading ? 'Registering...' : 'Register'}
              </button>
              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={openLoginModal}
                  className="text-[#7a5515] hover:underline"
                >
                  Login
                </button>
              </p>
            </form>
          </div>
        </div>
      )}
      {/* OTP Modal */}
      {showOTPModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-clip-text bg-white bg-opacity-40 backdrop-blur-[2px]">
          <div
            ref={otpModalRef}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto p-8 relative animate-fade-in"
          >
            {console.log('OTP modal rendering')}
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-2xl font-bold"
              onClick={closeModals}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-center mb-6 text-[#7a5515]">
              Verify OTP
            </h2>
            <p className="text-center text-sm text-gray-600 mb-4">
              Enter the 6-digit OTP sent to Shraddha Media Admin
            </p>
            <form onSubmit={handleOTPSubmit} className="space-y-5">
              <div className="flex justify-between gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOTPChange(e, index)}
                    onPaste={index === 0 ? handleOTPPaste : undefined}
                    ref={(el) => (otpInputs.current[index] = el)}
                    className="w-12 h-12 text-center text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7a5515]"
                  />
                ))}
              </div>
              <p className="text-center text-sm text-gray-600">
                Time remaining: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
              </p>
              {otpError && <p className="text-[#7a5515] text-sm text-center">{otpError}</p>}
              <button
                type="submit"
                className={`w-full py-2 cursor-pointer rounded-lg bg-[#7a5515] text-white font-semibold shadow hover:bg-[#b67522] transition-all duration-200 ${
                  loading || timer === 0 ? 'opacity-60 cursor-not-allowed' : ''
                }`}
                disabled={loading || timer === 0}
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button
                type="button"
                onClick={handleResendOTP}
                className={`w-full py-2 cursor-pointer rounded-lg border border-[#7a5515] text-[#7a5515] font-semibold hover:bg-[#7a5515] hover:text-white transition-all duration-200 ${
                  timer > 0 || loading ? 'opacity-60 cursor-not-allowed' : ''
                }`}
                disabled={timer > 0 || loading}
              >
                Resend OTP
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;