import { uploadImage } from "../helpers/upload.js";
import { News } from "../models/newsarticles.model.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()
import bcrypt from 'bcrypt';
import { sendOtpEmail } from "../services/sendOtpEmail.js";
import {connectDb} from '../config/connectDb.js'

// Generate JWT token
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
};


//resend OTP

export const resendotp = async(req,res)=>{

    try {

        console.log(req.body)

        const {userId} = req.body
        
                await connectDb()

        const user = await User.findById(userId)

        if(!user){
            return res.status(400).json({success:false,message:"Unable to Resend OTP Register Now"})
        }

        
        const otp = Math.floor(100000 + Math.random() * 900000)

        const expiresIn = 60 * 1000
        const expiresAt = Date.now() + expiresIn

        console.log("Resend OTP : ",otp)
          
        await sendOtpEmail(user.email, otp);

        const newUser = await User.findByIdAndUpdate(userId,{otp,otpExpiresIn:expiresAt},{ new: true, select: "_id username email" });
        
        
        res.status(201).json({success:true, message: "OTP Sent successful",user:newUser});



    } catch (error) {
        console.log("Error : ",error.message)
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }

}


//Verify OTP

export const verifyOTP = async (req, res) => {
  try {
    const { otp } = req.body;

    
            await connectDb()

    if (!req.session.otp || !req.session.userData) {
      return res.status(400).json({ success: false, message: "OTP expired. Request a new one." });
    }

    const now = Date.now();

    if (now > req.session.otpExpiresAt) {
      // Clear session
      req.session.otp = null;
      req.session.userData = null;
      req.session.otpAttempts = null;
      req.session.otpExpiresAt = null;

      return res.status(400).json({ success: false, message: "OTP expired. Request a new one." });
    }

    req.session.otpAttempts = req.session.otpAttempts || 0;

    if (parseInt(otp) !== req.session.otp) {
      req.session.otpAttempts += 1;

      if (req.session.otpAttempts >= 3) {
        // Clear session after max attempts
        req.session.otp = null;
        req.session.userData = null;
        req.session.otpAttempts = null;
        req.session.otpExpiresAt = null;

        return res.status(400).json({ success: false, message: "Maximum OTP attempts reached. Please request a new OTP." });
      }

      return res.status(400).json({
        success: false,
        message: `Invalid OTP. You have ${3 - req.session.otpAttempts} attempts left.`
      });
    }

    const newUser = await User.create(req.session.userData);

    const token = generateToken(newUser._id);

    // ✅ Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    req.session.otp = null;
    req.session.userData = null;
    req.session.otpAttempts = null;
    req.session.otpExpiresAt = null;

    return res.status(200).json({
      success: true,
      message: `OTP verified! Welcome, ${newUser.username}`,
      user: { username: newUser.username, email: newUser.email }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};



//Delte user 

export const deleteUser = async(req,res)=>{
    try {
        const {email} = req.body

        
                await connectDb()
    
        const user = await User.findOneAndDelete({email})

        if(!user){
            return res.status(400).json({success:false,message:"No User FOund"})
        }
    
        return res.status(200).json({success:true,message:"Deleted Successfully"})
        
    } catch (error) {
            return res.status(500).json({success:false,message:error.message})
            
    }


}



// ✅ Register new user
export const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    console.log(username)

    try {

      
              await connectDb()

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(401).json({success:false, message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const otp = Math.floor(100000 + Math.random() * 900000)

        const expiresIn = 60 * 1000
        const expiresAt = Date.now() + expiresIn

        console.log("OTP is : ",otp)

         req.session.otp = otp;
    req.session.otpExpiresAt = expiresAt;
    req.session.userData = { username, email, password: hashedPassword };
    req.session.otpAttempts = 0;

        await sendOtpEmail(email, otp);

        res.status(201).json({success:true, message: "OTP Sent successful",user:email});
    } catch (error) {
        console.log("error :",error.message)
        res.status(500).json({ message: "Server error", error });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {

      
              await connectDb()

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = generateToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.json({success:true, user:user.username, message: "Login successful" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};


export const checkauth = async (req, res) => {
  try {

    
            await connectDb()
    const user = await User.findById(req.userId.id).select('-password -refreshToken -otp -otpExpiresIn');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}


export const uploadfile = async (filepath)=>{
    try {

        const upload = await uploadImage(filepath)

        const resulturl = upload

        console.log("Uplaoded inside Upload Fn.",resulturl)

        return resulturl

    } catch (error) {
        console.log("Error in Uplaod Fn.", error.message)   
    }
}


export const addnewsArticle = async(req,res)=>{
    try {

        let imgurl

        
                await connectDb()

        const {id} = req.userId

        const {title,image,description,category,isTrending} = req.body
        console.log(image)

        if(!title || !description || !category){
            return res.status(400).json({message: "All fields are required"});
        }

        if(req.file){
             imgurl = await uploadfile(req.file.path);
        }
        else{
            imgurl = image
        }

        const newscategory = category.toLowerCase()


        const newsArticle = await News.create({
            title,
            image: imgurl,
            description,
            category: newscategory,
            user_id:id,
            trending: isTrending,
            
        });

        await newsArticle.save();

        await User.findByIdAndUpdate(
            id,
            { $push: { news: newsArticle._id } }
        );

        res.status(201).json({
            message: "News article added successfully",
            data: newsArticle
        });


    } catch (error) {
        console.log("Error in addnewsArticle:", error.message)
         res.status(500).json({ message: error.message });
    }
}


export const logoutUser = async(req,res)=>{
    res.clearCookie('token', {
    httpOnly: true,
    secure: true,
    sameSite:process.env.NODE_ENV === "production" ? "none" : "lax"
  });
  res.status(200).json({success:true, message: 'Logged out successfully' });
}