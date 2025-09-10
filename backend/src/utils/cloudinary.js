import { v2 as cloudinary } from "cloudinary"
import dotenv from "dotenv"
import fs from "fs"

dotenv.config({
    path: "./.env"
})

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});


export const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) {
            return null;
        }

        const response = await cloudinary.uploader.upload(localFilePath);
        if (!response) {
            return null;
        }
        fs.unlinkSync(localFilePath);
        return response;
    } catch (error) {
        console.log('Something went wrong at uploading the file in cloudinary :', error);

    }
}