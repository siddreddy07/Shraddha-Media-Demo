import React, { useContext, useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import  { Toaster } from 'react-hot-toast';
import Layout from './Layout'
import Homepage from './pages/Homepage'
import CategoryNewsPage from './pages/CategoryNewsPage'

import NewsArticlePage from './pages/NewsArticlePage'
import NewsletterCMS from './pages/NewsletterCMS'
import { AuthContext } from './contextapi/AuthContext'
import Dashboard from './pages/dashboard'
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import OnCameraPage from './pages/OnCameraPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';

const App = () => {


    const { isAuth,news, user,checkAuth,getallnews, register, login, logout } = useContext(AuthContext);
      
useEffect(() => {
  const checkAndFetchNews = () => {
    const isMobile = window.innerWidth < 768;

    // Only fetch if desktop/tablet and news not loaded yet
    if (!isMobile && (!news || news.length === 0)) {
      getallnews();
    }

    // Check auth if user not logged in
    if (!user) {
      checkAuth();
    }
  };

  // Initial check
  checkAndFetchNews();

  // Add resize listener
  window.addEventListener('resize', checkAndFetchNews);

  // Cleanup listener on unmount
  return () => {
    window.removeEventListener('resize', checkAndFetchNews);
  };
}, [news, user]);



  return (
    <div className='h-full'>
        <Toaster
    position="top-center"
    reverseOrder={false}
  />
    
  
          <Routes>
  
            <Route path="/" element={<Layout />}>
           
              <Route index element={<Homepage/>} />
              <Route path='/about-us' element={<AboutUsPage/>} />
              <Route path='/privacy-policy' element={<PrivacyPolicy/>} />
              <Route path='/terms' element={<TermsAndConditions/>} />
              <Route path='/contact-us' element={<ContactUsPage/>} />
              <Route path='/:category' element={<CategoryNewsPage/>} />
              <Route path='/news/on-camera' element={<OnCameraPage/>} />
              <Route path='/dashboard/:category' element={<Dashboard/>} />
              <Route path='news/:category/:title/:id' element={<NewsArticlePage/>} />
              <Route path='news/cms' element={
      isAuth
        ? <NewsletterCMS />
        : <Homepage />
    } />
  
            </Route>
  
  
  
          </Routes>
  

      

    </div>
)}

export default App