import { uploadImage } from "../helpers/upload.js";
import { News } from "../models/newsarticles.model.js";
import { v4 as uuidv4 } from 'uuid';
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()
import bcrypt from 'bcrypt';
import { sendOtpEmail } from "../services/sendOtpEmail.js";
import {connectDb} from '../config/connectDb.js'
import { getSession,setSession , deleteSession } from "../services/sessions.js";

// Generate JWT token
const generateToken = async(userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
};

const OTP_EXPIRY = 180;
const MAX_OTP_ATTEMPTS = 3;

//resend OTP

export const resendOTP = async (req, res) => {
  try {
    const { sessionId } = req.body; // frontend sends the sessionId
    console.log("Session: ",sessionId)
    const session = await getSession(`otp:${sessionId}`);

    console.log(session)

    if (!session)
      return res.status(400).json({ success: false, message: "Resend window expired. Register again." });

    const newOtp = Math.floor(100000 + Math.random() * 900000);
    session.otp = newOtp;
    session.attempts = 0;

   const data =  await setSession(`otp:${sessionId}`, session, OTP_EXPIRY);
  if(!data){
    return res.status(401).json({success:false,message:'Session Expired. Re-register'})
  }
    await sendOtpEmail(data.email,newOtp)
    console.log("Resent OTP:", newOtp);

    return res.status(200).json({ success: true, message: "OTP resent successfully" });
  } catch (err) {
    console.error("Resend OTP Error:", err.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


//Verify OTP

export const verifyOTP = async (req, res) => {
  try {
    const { sessionId, otp } = req.body; // frontend sends the sessionId
    const session = await getSession(`otp:${sessionId}`);

    if (!session) return res.status(400).json({ success: false, message: "OTP expired" });

    if (parseInt(otp) !== session.otp) {
      session.attempts += 1;

      if (session.attempts >= MAX_OTP_ATTEMPTS) {
        await deleteSession(`otp:${sessionId}`);
        return res.status(401).json({ success: false, message: "Maximum attempts reached" });
      }

      await setSession(`otp:${sessionId}`, session, OTP_EXPIRY);
      return res.status(400).json({
        success: false,
        message: `Invalid OTP. Attempts left: ${MAX_OTP_ATTEMPTS - session.attempts}`,
      });
    }

    // OTP correct → create user
    const newUser = await User.create({
      username: session.username,
      email: session.email,
      password: session.password,
    });

    await deleteSession(`otp:${sessionId}`);

    const token = await generateToken(newUser._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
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
    await connectDb();
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(401).json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000);

    const sessionId = uuidv4(); // generate temporary session ID

    // Save OTP + user data in Redis for 1 minute
    await setSession(`otp:${sessionId}`, {
      otp,
      username,
      email,
      password: hashedPassword,
      attempts: 0,
    }, OTP_EXPIRY);

    await sendOtpEmail(email,otp)
    console.log("OTP:", otp);

    // Return sessionId to frontend
    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      user:email,
      sessionId,  // frontend must store this temporarily
    });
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


export const uploadfile = async (fileBuffer, filename) => {
  try {
    // Example: Cloudinary or S3 uploader that accepts buffer
    const result = await uploadImage(fileBuffer, filename);
    console.log("Uploaded inside Upload Fn.", result);
    return result;
  } catch (error) {
    console.log("Error in Upload Fn.", error.message);
    throw error; // propagate
  }
};



export const addnewsArticle = async (req, res) => {
  try {
    await connectDb();
    const { id } = req.userId;
    const { title, description, category, isTrending } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let imgurl;

    // ✅ Use req.file if user uploaded a file
    if (req.file) {
      imgurl = await uploadfile(req.file.buffer, req.file.originalname);
      if (!imgurl) {
        return res.status(500).json({ message: "Image upload failed" });
      }
    } else if (req.body.image) {
      // Optional: fallback to base64 URL if sent
      imgurl = req.body.image;
    } else {
      return res.status(400).json({ message: "Image is required" });
    }

    const newsArticle = await News.create({
      title,
      image: imgurl,
      description,
      category: category.toLowerCase(),
      user_id: id,
      trending: isTrending,
    });

    await User.findByIdAndUpdate(id, { $push: { news: newsArticle._id } });

    res.status(201).json({
      message: "News article added successfully",
      data: newsArticle,
    });
  } catch (error) {
    console.log("Error in addnewsArticle:", error.message);
    res.status(500).json({ message: error.message });
  }
};



export const logoutUser = async(req,res)=>{
    res.clearCookie('token', {
    httpOnly: true,
    secure: true,
    sameSite:process.env.NODE_ENV === "production" ? "none" : "lax"
  });
  res.status(200).json({success:true, message: 'Logged out successfully' });
}