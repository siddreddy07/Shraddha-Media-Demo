import { createContext, useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null); // store logged-in user data if needed
  const [news,setnews] = useState(null)



  const checkAuth = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/auth/me`, { withCredentials: true });
        setIsAuth(true);
        setUser(res.data.user);
      } catch {
        setIsAuth(false);
        setUser(null);
      }
    };

  const register = async (formData) => {
    try {
        console.log(formData)
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/register`, formData, {
        withCredentials: true, // so cookies get stored
      });
      setIsAuth(true);
      setUser(res.data.user);
      
      toast.success('Registration Successfull')
    } catch (err) {
      toast.error("Unable to Register. Try again later")
      console.error("Registration failed", err);
    }
  };

  const login = async (formData) => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/login`, formData, {
        withCredentials: true,
      });
      setIsAuth(true);
      console.log(res.data.user)
      setUser(res.data.user);
      checkAuth()
      toast.success('Login Successfull')
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const logout = async() => {
     const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/logout`,{},{withCredentials:true})
     if(res){
         setIsAuth(false);
         setUser(null);
         toast.success("Logged Out Successfully !")
     }
     else{
         console.log('Unable to Logout . Try Again Later')
         toast.error('Try Again Later')
     }
  };

  const dashboardcategory = async(category)=>{

    console.log(category)

    const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/news/dashboardnews/${encodeURIComponent(category)}`,{withCredentials:true})

    if(res.data){
        console.log(res.data)
        setnews(res.data)
    }
    else{
        console.log("No response : ")
    }

  }

  const editSubmit = async(articleid,formData)=>{

    try {

    const res = await axios.patch(`${import.meta.env.VITE_BACKEND_URL}/api/news/update/${articleid}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      });

      if(res.data){
        console.log("Edited Successfully")
        toast.success('Edited Successfully')
      }
      else{
        console.log("Something Went Wrong Try Again .")
        toast.error('Try Again')
      }
        
    } catch (error) {
        console.log("Error : ",error.message)   
        toast.error("SOmething Went Wrong")
    }


  }


  const deleteArticle = async(articleid)=>{

    try {

    const res = await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/news/delete/${articleid}`, 
    {
        withCredentials: true,
      });

      if(res.data){
        console.log("Deleted Successfully")
        toast.success("Article Deleted Successfully !")
      }
      else{
        console.log("Something Went Wrong Try Again .")
        toast.error("Unable to Delete")
      }
        
    } catch (error) {
        console.log("Error : ",error.message) 
        toast.error("Something Went Wrong")  
    }


  }

  const getallnews = async()=>{
    try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/news/get-news`)
        const {data} = res
        console.log("res : ",data)
        setnews(data)

    } catch (error) {
        console.log("error : ",error.message)
    }
  }

  return (
    <AuthContext.Provider value={{ isAuth, user,news,deleteArticle,getallnews, register,editSubmit, checkAuth,dashboardcategory, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
