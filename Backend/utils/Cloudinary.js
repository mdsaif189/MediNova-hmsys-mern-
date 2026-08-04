import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// For upload files on cloudinary

export async function uploadToCloudinary(filePath, folder = "Doctor") {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "image",
    });

    fs.unlinkSync(filePath);
    return result;
  } 
  catch (err) {
    console.log("Cloudinary upload error", err);
    throw err;
  }

 
}
 //  if we want to delete image of cloudinary
 export async function deleteFromCloudinary(PublicId) {
    try {
      if (!PublicId) return;
      await cloudinary.uploader.destroy(PublicId);
    } 
    catch (err) {
      console.log("Cloudinary delete error", err);
      throw err;
    }
  }

export default cloudinary;