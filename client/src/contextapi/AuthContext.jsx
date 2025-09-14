import { createContext, useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null); // store logged-in user data if needed
  const [news,setnews] = useState(null)

  const navigate = useNavigate()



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
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/register`,
      formData,
      { withCredentials: true }
    );

    if (res.data?.success) {
      setUser(res.data.user);
      toast.success(res.data.message || "✅ Registration Successful!");
      return res.data.user
    }
  } catch (err) {
    console.error("Registration failed:", err);

    // check if backend sent a message
    if (err.response && err.response.data?.message) {
      toast.error(err.response.data.message); // e.g. "User already exists"
      return false
    } else {
      toast.error("❌ Unable to Register. Try again later.");
      return false
    }
  }
};


  const login = async (formData) => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/login`, formData, {
        withCredentials: true,
      });
      if (res.data?.success) {
        setIsAuth(true);
      setUser(res.data.user);
      checkAuth()
      toast.success(res.data.message || "✅ Registration Successful!");
    }
    } catch (err) {
      console.error("Login failed", err);
      toast.error("Invalid Credentials / Try Again Later")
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
    let res;

    if(category == 'on-camera'){
        res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/news/new/all`,{withCredentials:true})
    }
else{
  res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/news/dashboardnews/${encodeURIComponent(category)}`,{withCredentials:true})
}

    if(res.data){
        console.log(res.data)
        setnews(res.data)
    }
    else{
        console.log("No response : ")
    }

  }

  const editSubmit = async(articleid,formData,category)=>{

    try {

      let res;
      console.log("Category",category)

      if(category === 'on-camera'){

         res = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/news/new/update/on-camera/${articleid}`, formData, {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
          });
      }

      else{
        res = await axios.patch(`${import.meta.env.VITE_BACKEND_URL}/api/news/update/${articleid}`, formData, {
           headers: { 'Content-Type': 'multipart/form-data' },
           withCredentials: true,
         });
      }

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


  const verifyotp = async (formdata) => {
  try {

    // ✅ Send request
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/verifyotp`,
      formdata,
      { withCredentials: true }
    );

    // ✅ Success case
    if (res.data?.success) {
      console.log("OTP Verified Successfully ✅", res.data);

      setIsAuth(true);
      setUser(res.data.user);

      toast.success(res.data.message || "OTP Verified Successfully");
      return true
    } else {
      // Backend returned error with success:false
      toast.error(res.data.message || "OTP Verification Failed");
      return false
    }

  } catch (error) {
    // ✅ Capture backend error message if available
    console.error("Error Verifying OTP:", error.response?.data || error.message);

    toast.error(
      error.response?.data?.message || "Error Verifying OTP. Please try again."
    );
  }
};


const resendOtp = async(userId)=>{

  try {
    console.log("Indie context : ",userId)
    const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/resendotp`,userId,{withCredentials:true})

    if(res.data?.success){
      setIsAuth(true)
      setUser(res.data.user)
      toast.success(res.data?.message || 'OTP Sent Successfully')
      return res.data.user
    }
     else {
      // Backend returned error with success:false
      toast.error(res.data.message || "OTP Verification Failed");
      return false
    }

  } catch (error) {
    console.error("Error Verifying OTP:", error.response?.data || error.message);

    toast.error(
      error.response?.data?.message || "Error Verifying OTP. Please try again."
    );
  }

}


  const deleteArticle = async(articleid,category)=>{

    try {

      let res;

      if(category === 'on-camera'){

        res = await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/news/new/delete/on-camera/${articleid}`, 
       {
           withCredentials: true,
         });
      }
      
      else {
        res = await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/news/delete/${articleid}`, 
       {
           withCredentials: true,
         });
      }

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
    <AuthContext.Provider value={{ isAuth, user,news,deleteArticle,getallnews,resendOtp,verifyotp, register,editSubmit, checkAuth,dashboardcategory, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
