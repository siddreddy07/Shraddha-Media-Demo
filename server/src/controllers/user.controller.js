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
const generateToken = async(userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
};

const OTP_EXPIRY = 60 * 1000;       // 1 minute in ms
const MAX_OTP_ATTEMPTS = 3;

//resend OTP

export const resendOTP = async (req, res) => {
  try {
    await connectDb()
    if (!req.session.otp || !req.session.userData)
      return res.status(400).json({ success: false, message: "Resend window expired. Register again." });

    const newOtp = Math.floor(100000 + Math.random() * 900000);
    req.session.otp = newOtp;
    req.session.otpExpiresAt = Date.now() + OTP_EXPIRY;
    req.session.otpAttempts = 0;

    await sendOtpEmail(req.session.userData.email, newOtp);
    console.log("OTP : ",newOtp)

    return res.status(200).json({ success: true, message: "OTP resent successfully" });
  } catch (err) {
    console.error("Resend OTP Error:", err.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};



//Verify OTP

export const verifyOTP = async (req, res) => {
  try {
    const { otp } = req.body;
    await connectDb()

    if (!req.session.otp || !req.session.userData)
      return res.status(400).json({ success: false, message: "OTP expired" });

    if (Date.now() > req.session.otpExpiresAt) {
      req.session.destroy(() => {});
      return res.status(400).json({ success: false, message: "OTP expired" });
    }

    if (parseInt(otp) !== req.session.otp) {
      req.session.otpAttempts += 1;

      if (req.session.otpAttempts >= MAX_OTP_ATTEMPTS) {
        req.session.destroy(() => {});
        return res.status(401).json({ success: false, message: "Maximum attempts reached" });
      }

      return res.status(400).json({
        success: false,
        message: `Invalid OTP. Attempts left: ${MAX_OTP_ATTEMPTS - req.session.otpAttempts}`,
      });
    }

    const newUser = await User.create(req.session.userData);
    await newUser.save()

    const istokengenerated = await generateToken(newUser._id)
    
    req.session.destroy(() => {}); // clean session
    
    if(!istokengenerated){
      return res.status(401).json({ success: true, message: "Unable to login Right now" });
    }
    
        res.cookie("token", token, {
                httpOnly: true,
                secure:true,
                sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

    return res.status(200).json({ success: true, message: "OTP verified", user: newUser });
  } catch (err) {
    console.error("Verify OTP Error:", err.message);
    return res.status(500).json({ success: false, message: "Server error" });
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
  try {
    await connectDb()
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser)
      return res.status(401).json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000);

    req.session.otp = otp;
    req.session.otpExpiresAt = Date.now() + OTP_EXPIRY;
    req.session.userData = { username, email, password: hashedPassword };
    req.session.otpAttempts = 0;

    await sendOtpEmail(email, otp);
    console.log("OTP : ",otp)

    return res.status(200).json({ success: true, message: "OTP sent successfully",user:email });
  } catch (err) {
    console.error("Register Error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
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

        const token = await generateToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({success:true, user:user.username, message: "Login successful" });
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

        if (req.file) {
  imgurl = await uploadfile(req.file.buffer);
} else {
  imgurl = image;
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