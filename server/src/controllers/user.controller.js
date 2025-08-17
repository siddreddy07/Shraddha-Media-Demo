import { uploadImage } from "../helpers/upload.js";
import { News } from "../models/newsarticles.model.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()
import bcrypt from 'bcrypt';
import { sendOtpEmail } from "../services/sendOtpEmail.js";


// Generate JWT token
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
};


//resend OTP

export const resendotp = async(req,res)=>{

    try {

        console.log(req.body)

        const {userId} = req.body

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
    const { userId, otp } = req.body;

    console.log("otp : ",otp)

    if (!userId || !otp) {
      return res.status(400).json({ success: false, message: "Fields are Required" });
    }

    const now = Date.now();
    const userverify = await User.findById(userId);

    if (!userverify) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (now > userverify.otpExpiresIn) {
      return res.status(400).json({ success: false, message: "OTP Expired. Please Try Again" });
    }

    if (otp != userverify.otp) {
      return res.status(400).json({ success: false, message: "Please Enter Valid OTP" });
    }

    const token = generateToken(userverify._id);

    console.log(token)

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    const updateduser = await User.findByIdAndUpdate(
  userverify._id,
  { isVerified: true },
  { new: true, select: "_id username email" }
);

console.log("Updateduser :",updateduser)
    return res.status(200).json({
      success: true,
      message: `OTP Verified ! Hi 👋 ${updateduser?.username}`,
      user: updateduser
    });

  } catch (error) {
    console.log("error:", error.message);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};


//Deelte user 

export const deleteUser = async(req,res)=>{
    try {
        const {email} = req.body
    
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
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(401).json({success:false, message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const otp = Math.floor(100000 + Math.random() * 900000)

        const expiresIn = 60 * 1000
        const expiresAt = Date.now() + expiresIn

        console.log("OTP is : ",otp)

        const newUser = await User.create({ username, email, password: hashedPassword ,otp,otpExpiresIn:expiresAt});
        
        await newUser.save()

        await sendOtpEmail(newUser.email, otp);

        const safeUser = await User.findById(newUser._id).select("_id username email");

        res.status(201).json({success:true, message: "OTP Sent successful",user:safeUser});
    } catch (error) {
        console.log("error :",error.message)
        res.status(500).json({ message: "Server error", error });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = generateToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.json({success:true, user:user.username, message: "Login successful" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};


export const checkauth = async (req, res) => {
  try {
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
    sameSite: 'strict'
  });
  res.status(200).json({success:true, message: 'Logged out successfully' });
}