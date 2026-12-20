import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

export const connectDB = async () => {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("MONGODB_URI is missing.");
    }

    const parsed = new URL(uri);

    if (!parsed.pathname || parsed.pathname === "/") {
        parsed.pathname = `/${DB_NAME}`;
    }

    const connection = await mongoose.connect(parsed.toString());

    console.log(
        `MongoDB connected: ${connection.connection.host}/${DB_NAME}`
    );

    return connection;
};