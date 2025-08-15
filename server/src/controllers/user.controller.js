import { uploadImage } from "../helpers/upload.js";
import { News } from "../models/newsarticles.model.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()
import bcrypt from 'bcrypt';


// Generate JWT token
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
};

// ✅ Register new user
export const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    console.log(username)

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({ username, email, password: hashedPassword });
        
        
        await newUser.save()


        const token = generateToken(newUser._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(201).json({ message: "Registration successful" });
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