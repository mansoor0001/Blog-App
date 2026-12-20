
import { User } from "../models/user.model.js";

const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict"
};

export const userLogin = async (req, res) => {
    try {
        let { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter both your email address and password to continue."
            });
        }

        email = email.trim().toLowerCase();
        password = password.trim();

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Your password must be at least 8 characters long."
            });
        }

        let user = await User.findOne({ email });

        if (user) {
            const isPasswordValid = await user.isPasswordValid(password);

            if (!isPasswordValid) {
                return res.status(401).json({
                    success: false,
                    message: "The password you entered is incorrect. Please try again."
                });
            }

        } else {
            // New user: automatically create account
            user = await User.create({
                email,
                password
            });
        }

        // Generate access token
        const access = await user.generateAccessToken();

        // Never send password to frontend
        const safeUser = {
            _id: user._id,
            email: user.email
        };

        return res
            .status(200)
            .cookie("accessToken", access, options)
            .json({
                success: true,
                user: safeUser,
                access,
                message: "Welcome! You have successfully logged in."
            });

    } catch (error) {
        console.error("Login error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with this email address already exists. Please log in."
            });
        }

        return res.status(500).json({
            success: false,
            message: "We couldn't process your login request due to a server error. Please try again later."
        });
    }
};

export const userLogout = async (req, res) => {
    return res
        .status(200)
        .clearCookie("accessToken", options)
        .json({
            success: true,
            message: "You have been logged out successfully. See you again soon!"
        });
};
