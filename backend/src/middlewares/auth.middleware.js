import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const protectedRoute = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        const token = authorization?.startsWith("Bearer ")
            ? authorization.slice(7).trim()
            : null;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication is required. Please log in."
            });
        }

        if (!process.env.ACCESS_TOKEN_SECRET) {
            throw new Error("ACCESS_TOKEN_SECRET is not configured.");
        }

        const decoded = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Your account could not be verified. Please log in again."
            });
        }

        req.user = user;

        return next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Your session is invalid or expired. Please log in again."
        });
    }
};