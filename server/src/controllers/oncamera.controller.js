
import {connectDb} from '../config/connectDb.js'
import {onCamera} from '../models/oncamera.model.js';



export const createoncamera = async(req,res)=>{

    try {

    await connectDb()
    const { title, videoUrl, user_id } = req.body;
    const newEntry = new onCamera({ title, url:videoUrl, user_id });
    await newEntry.save();
    res.status(201).json({success:true,message:'Successfully Publish on-Camera'});

    } catch (error) {
        console.log('Error : ',error.message)
        res.status(500).json({ message: error.message });
    }

}

export const gettoponcamera = async(req,res)=>{

    try {

        await connectDb()
        const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 15;

    const total = await onCamera.countDocuments();

    const oncameravideos = await onCamera.find()
      .sort({ createdAt: -1 })          // latest first
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("user_id")



    res.status(200).json({ success:true,
      data: oncameravideos,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    });
  } catch (error) {
    res.status(500).json({success:false, message: error.message });
  }

}


export const getAlloncamera = async(req,res)=>{
    try {
    await connectDb();

    const {id} = req.userId;

    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }

    const videos = await onCamera.find({ user_id: id })
      .sort({ createdAt: -1 })
      .populate("user_id");

    res.status(200).json({ success: true, data: videos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export const deleteonCamera = async(req,res)=>{

     try {
        await connectDb()
    const deletedEntry = await onCamera.findByIdAndDelete(req.params.id);
    if (!deletedEntry) return res.status(404).json({ message: "Not found" });
    res.status(200).json({success:true, message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({success:false, message: error.message });
  }

}


export const editonCamera = async(req,res)=>{
    try {
       await  connectDb()
    const id = req.params.id;
    const data = req.body;

    const updated = await onCamera.findByIdAndUpdate(id, data, { new: true });

    if (!updated) {
      return res.status(404).json({ message: "Entry not found" });
    }

    return res.status(200).json({message:'Updated Successfully',updated});
  } catch (err) {
    console.log("Error : ",err.message)
    return res.status(500).json({ message: err.message });
  }
}