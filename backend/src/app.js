import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import userRoutes from "./routes/user.route.js";
import commentRoutes from "./routes/comment.route.js";
import blogRoutes from "./routes/blog.route.js";

const app = express();

const allowedOrigins = (
    process.env.FRONTEND_URL || "http://localhost:5173"
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(
            new Error("This origin is not allowed by CORS.")
        );
    },
    credentials: true
}));

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({
    extended: true,
    limit: "2mb"
}));

app.use(cookieParser());

app.get("/api/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "QuickBlog API is running."
    });
});

app.use("/api/user", userRoutes);
app.use("/api/comment", commentRoutes);
app.use("/api/blog", blogRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
});

app.use((error, _req, res, _next) => {
    console.error("Request error:", error);

    if (error.message?.includes("CORS")) {
        return res.status(403).json({
            success: false,
            message: error.message
        });
    }

    return res.status(error.status || 500).json({
        success: false,
        message: error.message || "An unexpected server error occurred."
    });
});

export default app;