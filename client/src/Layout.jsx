import React from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='h-full'>

        <Navbar/>

        <main className='py-18 -z-0'>
            <Outlet />
        </main>
              <footer className="bg-zinc-800 bottom-0 mb-0 w-full text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          <p>&copy; 2025 Shraddha Media News Portal. All rights reserved.</p>
        </div>
      </footer>
     </div>
  

)}

export default Layout