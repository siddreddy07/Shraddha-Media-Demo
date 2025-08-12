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
      <footer className="bg-zinc-800 bottom-0 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          <p>&copy; 2025 Shraddha Media News Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
