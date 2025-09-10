import jwt from "jsonwebtoken"
import { User } from "../models/user.model.js";

export const protectedRoute = async (req, res, next) => {
    try {
        let token = req.headers.authorization;
        
        if (!token) {
            return res.status(404).json({
                message: "User not loggedin, please login",
                success: false
            })
        }

        if (token && token.startsWith("Bearer")) {
            token = token.split(" ")[1];
            const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
            req.user = await User.findById(decoded.id).select("-password");
            
            next();
        }
    } catch (error) {
        console.log("Something went wrong at authenticating at auth.middleware.js :", error);

    }
}