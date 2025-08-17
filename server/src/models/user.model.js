import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true, unique: true },
    email: { type: String, required: true, trim: true, unique: true },
    password: { type: String, required: true },

    refreshToken: { type: String },

    otp: { type: String },
    otpExpiresIn: { type: Date },
    news: [{ type: mongoose.Schema.Types.ObjectId, ref: "News" }],
    isVerified: { type: Boolean, default: false }
  },
  { timestamps: true })

export const User = mongoose.model("User",userSchema);