import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./db/db.js";

const PORT = process.env.PORT || 8000;

if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
}

if (!process.env.ACCESS_TOKEN_SECRET) {
    throw new Error("ACCESS_TOKEN_SECRET is not configured.");
}

try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`QuickBlog API listening on port ${PORT}`);
    });

} catch (error) {
    console.error("QuickBlog failed to start:", error);
    process.exit(1);
}