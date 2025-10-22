import React, { useContext, useEffect } from 'react'
import Header from '../components/Homepage/Header'

import { AuthContext } from "../contextapi/AuthContext";
import Mobview from '../components/Homepage/Mobview';

const Homepage = () => {

  const { getallnews,checkAuth, news,setSelectedOption } = useContext(AuthContext);

  useEffect(()=>{
    const isMobile = window.innerWidth < 768;
    console.log(isMobile)
    if(!isMobile){
      getallnews()
    }
     window.scrollTo(0, 0);
    setSelectedOption("home")

  },[])
  return (
    <div className='min-h-screen w-full'>

      <div className='w-full h-full md:block hidden'>
        <Header/>
      </div>
      <div className='w-full h-full md:hidden'>
        <Mobview/>
      </div>

    </div>
  )
}

export default Homepage