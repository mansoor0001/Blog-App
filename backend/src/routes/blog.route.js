import express from "express";

import {
    createBlog,
    deleteBlog,
    getAllBlogs,
    getBlogById,
    handleGenerate,
    handlePublish
} from "../controllers/blog.controller.js";

import { protectedRoute } from "../middlewares/auth.middleware.js";
import { upload } from "../utils/multer.js";

const route = express.Router();

route.post(
    "/create",
    protectedRoute,
    upload.single("thumbnail"),
    createBlog
);

route.post("/publish", protectedRoute, handlePublish);
route.post("/delete", protectedRoute, deleteBlog);
route.post("/generate", protectedRoute, handleGenerate);

route.get("/all", getAllBlogs);
route.get("/:id", getBlogById);

export default route;