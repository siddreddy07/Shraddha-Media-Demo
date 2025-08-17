import React from 'react'
import Navbar from './components/Navbar'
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
      

<footer className="bg-zinc-800">
    <div className="mx-auto w-full max-w-screen-xl">
        <div className="flex items-center justify-center">
          <div className="">
              <a href="/" className="flex items-center">
                  <img src="/SM_White.png" className="h-28" alt="Shraddha Media Logo" />
                  <span className="self-center text-2xl font-semibold text-white whitespace-nowrap">SHRADDHA MEDIA</span>
              </a>
          </div>
      </div>
      <hr className=" border-zinc-400 mb-4 -mt-2 mx-auto" />
      <div className="sm:flex items-center w-full px-4 sm:justify-between">
          <span className="text-sm text-gray-500 flex justify-center items-center text-center dark:text-gray-400"><p>© 2025 <a href="/" className="hover:underline"> Shraddha Media™</a></p>. All Rights Reserved.
          </span>
          
          <div className="flex mt-4 justify-center items-center sm:mt-0">
            <div className='mb-4 flex items-center'>

            <div className='border-r-4 mr-2 border-zinc-200 px-2'>
            <a href="/about-us" className='text-zinc-500 hover:text-white hover:underline hover:transition-all hover:ease-linear duration-300 font-bold'>About Us</a>
          </div>

                        <a href="mailto:shraddhamediacms@gmail.com" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail-icon lucide-mail"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
              <span className="sr-only">Email page</span>
              </a>
              
              <a href="https://www.facebook.com/people/Shraddha-Media/100063468439755/" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-facebook-icon lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>

                  <span className="sr-only">Facebook page</span>
              </a>
              <a href="https://www.instagram.com/shraddha.media24" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram-icon lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  <span className="sr-only">Instagram community</span>
              </a>
              <a href="https://youtube.com/@shraddhamediaoriginals" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-youtube-icon lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
                  <span className="sr-only">Youtube Chanel</span>
              </a>
              
              <a href="https://x.com/Shraddha_Media" target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-twitter-icon lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                  <span className="sr-only">Twitter account</span>
              </a>

              
            </div>
          </div>
      </div>
    </div>
</footer>

    </div>
  )
}

export default Layout
