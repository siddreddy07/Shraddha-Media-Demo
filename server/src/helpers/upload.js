import { v2 as cloudinary } from 'cloudinary';

import dotenv from 'dotenv';

dotenv.config();

   cloudinary.config({ 
        cloud_name: 'dk759onsg', 
        api_key: '769649747989476', 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });


   export const uploadImage = async (filePath) => {

            try {

                const result = await cloudinary.uploader.upload(filePath)
                const url = result.secure_url
                console.log("Image Uploaded : ",url)
                return url

            } catch (error) {
                    console.log("Error Uploading Image : ",error.message)
            }

   } 


   export const deleteImage = async(publicid)=>{
    try {
        const result = await cloudinary.uploader.destroy(publicid)
        console.log("File Deleted: ",result)
        return true
        
    } catch (error) {
        console.log("Error in delete Image ",error.message)
        return false
    }
   }