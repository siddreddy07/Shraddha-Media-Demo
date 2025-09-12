import mongoose from "mongoose";

const oncameraSchema = new mongoose.Schema({
    title:{type:String,required:true,trim:true},
    url:{type:String,required:true},
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
},{timestamps:true})


export const onCamera = mongoose.model("onCamera",oncameraSchema)