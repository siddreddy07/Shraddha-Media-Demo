import React, { useEffect } from 'react'
import Header from '../components/Homepage/Header'

const Homepage = () => {

  useEffect(()=>{
     window.scrollTo(0, 0);
  },[])
  return (
    <div className='min-h-screen w-full'>


        <Header/>

    </div>
  )
}

export default Homepage