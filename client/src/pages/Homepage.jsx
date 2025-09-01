import React, { useContext, useEffect } from 'react'
import Header from '../components/Homepage/Header'

import { AuthContext } from "../contextapi/AuthContext";

const Homepage = () => {

  const { getallnews,checkAuth, news } = useContext(AuthContext);

  useEffect(()=>{
    checkAuth()
    getallnews()
     window.scrollTo(0, 0);
  },[])
  return (
    <div className='min-h-screen w-full'>


        <Header/>

    </div>
  )
}

export default Homepage