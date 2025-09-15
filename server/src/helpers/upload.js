import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config()
import streamifier from 'streamifier';

dotenv.config();

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUDNAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Upload Buffer directly
export const uploadImage = (fileBuffer, filename) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { public_id: filename },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );

    // Convert buffer to stream
    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });
};

// Delete Image
export const deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    console.log("File Deleted: ", result);
    return true;
  } catch (error) {
    console.log("Error in delete Image ", error.message);
    return false;
  }
};
