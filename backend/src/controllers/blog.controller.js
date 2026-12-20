
import { Blog } from "../models/blog.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import main from "../utils/generate.js";

export const createBlog = async (req, res) => {
    try {
        const {
            title,
            subtitle,
            description,
            category,
            publish
        } = req.body;

        const author = req.user._id;

        let thumbnailUrl = "";

        if (req.file?.path) {
            const upload = await uploadOnCloudinary(req.file.path);
            thumbnailUrl = upload?.url || upload?.secure_url || "";
        }

        const createdBlog = await Blog.create({
            author,
            title,
            subtitle,
            description,
            category,
            publish: publish === "true" || publish === true,
            thumbnail: thumbnailUrl
        });

        // Populate author details
        const populatedBlog = await Blog.findById(createdBlog._id)
            .populate("author");

        return res.status(201).json({
            success: true,
            message: "Your blog has been created successfully.",
            blog: populatedBlog
        });

    } catch (error) {
        console.error("Create blog error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create your blog. Please try again later."
        });
    }
};

export const deleteBlog = async (req, res) => {
    try {
        const { blogId } = req.body;

        const deleteBlog = await Blog.findByIdAndDelete(blogId);
        if (!deleteBlog) {
            return res
                .status(404)
                .json({
                    message: "The requested blog was not found. Please check the blog ID and try again.",
                    success: false
                });
        }

        return res
            .status(200)
            .json({
                message: "Your blog has been deleted successfully.",
                success: true
            });

    } catch (error) {
        console.log("Something went wrong in blog.controller.js at deleteBlog:", error);
        return res.status(500).json({
            message: "Unable to delete the blog due to a server error. Please try again later.",
            success: false
        });
    }
};

export const getBlogById = async (req, res) => {
    try {
        const blogId = req.params.id;

        const blog = await Blog.findById(blogId).populate("author");

        if (!blog) {
            return res
                .status(404)
                .json({
                    message: "The requested blog could not be found.",
                    success: false
                });
        }

        return res
            .status(200)
            .json({
                blog,
                message: "Blog details retrieved successfully.",
                success: true
            });
    } catch (error) {
        console.log("Something went wrong in blog.controller.js at blogById:", error);
        return res.status(500).json({
            message: "Unable to retrieve the blog due to a server error.",
            success: false
        });
    }
};

export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().populate("author");
        if (!blogs) {
            return res.status(404).json({
                message: "No blogs could be retrieved. Please try again later.",
                success: false
            });
        }

        return res.status(200).json({
            blogs,
            message: "All blogs have been retrieved successfully.",
            success: true
        });
    } catch (error) {
        console.log("Something went wrong in blog.controller.js at getAllBlogs:", error);
        return res.status(500).json({
            message: "Unable to retrieve blogs due to a server error. Please try again later.",
            success: false
        });
    }
};

export const handlePublish = async (req, res) => {
    try {
        const { blogId, status } = req.body;

        if (!blogId || typeof status !== 'boolean') {
            return res.status(400).json({
                message: "Invalid request. Please provide a valid blog ID and publication status.",
                success: false
            });
        }

        const updatedBlog = await Blog.findByIdAndUpdate(
            blogId,
            { publish: status },
            { new: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({
                message: "The requested blog was not found and could not be updated.",
                success: false
            });
        }

        return res.status(200).json({
            message: `Your blog has been ${status ? 'published' : 'unpublished'} successfully.`,
            blog: updatedBlog,
            success: true
        });

    } catch (error) {
        console.error("Something went wrong in blog.controller.js at handlePublish:", error);
        return res.status(500).json({
            message: "Unable to update the blog's publication status. Please try again later.",
            success: false
        });
    }
};

import generateBlog from "../utils/generate.js";

export const handleGenerate = async (req, res) => {
    try {
        const { title, subtitle, category } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a blog title before generating content."
            });
        }

        const content = await generateBlog({
            title,
            subtitle,
            category
        });

        return res.status(200).json({
            success: true,
            content,
            message: "Your blog content has been generated successfully."
        });

    } catch (error) {
        console.error("AI blog generation error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate blog content at the moment. Please try again later."
        });
    }
};
