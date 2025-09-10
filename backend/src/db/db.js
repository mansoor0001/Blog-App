import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

export const connectDB = async ()=>{
    try {
        const DBInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log("Database connected successsfully :",DBInstance.connection.host);
        
    } catch (error) {
        console.log("Something went wrong at connecting to the database :",error);
        
    }
}