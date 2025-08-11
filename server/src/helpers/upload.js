import { v2 as cloudinary } from 'cloudinary';

import dotenv from 'dotenv';

dotenv.config();

   cloudinary.config({ 
        cloud_name: 'deiiozl5e', 
        api_key: '997625267354775', 
        api_secret: process.env.CLOUDINARY_API_SECRET // Click 'View API Keys' above to copy your API secret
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