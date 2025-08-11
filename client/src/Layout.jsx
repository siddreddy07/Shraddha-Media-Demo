import React from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>

        <Navbar/>

        <main className='py-18 -z-0'>
            <Outlet />
        </main>

     </>
  )
}

export default Layout