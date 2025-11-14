import React from 'react'
import Navbar from './components/Navbar'
import { FaXTwitter } from "react-icons/fa6";
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
      {/* Navbar with fixed height */}
      
        <Navbar />
      

      {/* Main grows to fill space */}
      <main className="w-full min-h-screen py-8">
        <Outlet />
      </main>

      {/* Footer */}
      
      <footer className="bg-zinc-800 text-gray-400">
  <div className="mx-auto w-full max-w-screen-xl px-4 py-8">
    
    {/* Logo Section */}
    <div className="flex justify-center mb-6">
      <a href="/" className="flex items-center space-x-2">
        <img src="/SM_White.png" className="h-28" alt="Shraddha Media Logo" />
        <img src="/SM_footer.png" className="md:w-64 w-44 h-4 md:h-6" alt="Shraddha Media" />
      </a>
    </div>

    <hr className="border-zinc-600 mb-6" />

    {/* Policies + Socials */}
    <div className="flex flex-col md:flex-row md:justify-between md:items-start flex-wrap gap-6 text-center md:text-left">
      
      {/* Policies */}
      <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6">
        <a href="/about-us" className="hover:text-white hover:underline text-lg">About Us</a>
        <a href="/contact-us" className="hover:text-white hover:underline text-lg">Contact Us</a>
        <a href="/policies" className="hover:text-white hover:underline text-lg">Policies</a>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center md:justify-start items-center mt-4 md:mt-0">
        <a href="mailto:shraddhamediacms@gmail.com" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
          <span className="sr-only">Email page</span>
        </a>
        <a href="https://www.facebook.com/people/Shraddha-Media/100063468439755/" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook-icon"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          <span className="sr-only">Facebook page</span>
        </a>
        <a href="https://www.instagram.com/shraddha.media24" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram-icon"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          <span className="sr-only">Instagram community</span>
        </a>
        <a href="https://youtube.com/@shraddhamediaoriginals" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube-icon"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
          <span className="sr-only">Youtube Chanel</span>
        </a>
        <a href="https://x.com/Shraddha_Media" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
          <FaXTwitter size={22}/>
          <span className="sr-only">Twitter account</span>
        </a>
      </div>

    </div>

    <hr className="border-zinc-600 my-6" />

    {/* Copyright */}
    <p className="text-sm text-gray-500 text-center">
      © {new Date().getFullYear()} <a href="/" className="hover:text-white hover:underline">Shraddha Media™</a>. All Rights Reserved.
    </p>
  </div>
</footer>




    </div>
  )
}

export default Layout
