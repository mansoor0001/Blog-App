import { Blog } from "../models/blog.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import main from "../utils/generate.js";

export const createBlog = async (req, res) => {
    try {
        const { title, subtitle, description, category, publish } = req.body;
        const author = req.user;


        if ([title, subtitle, description, category, publish, author.toString()].some((field) => field.trim() === "")) {
            return res.status(404).json({
                message: "All fields are mandatory to fill",
                success: false
            })
        };

        const thumbnail = req?.file;
        if (!thumbnail) {
            return res.status(404).json({
                message: "Thumbnail is mandatory, please upload a thumbnail",
                success: false
            })
        };

        const upload = await uploadOnCloudinary(thumbnail?.path);

        const createBlog = await Blog.create({
            author,
            title,
            subtitle,
            description,
            category,
            publish,
            thumbnail: upload?.url
        })
        // console.log("createBlog :",createBlog);

        if (!createBlog) {
            return res.status(404).json({
                message: "Failed to create, please try again later",
                success: false
            })
        }

        return res.status(201).json({
            message: "Blog successfully created",
            success: true
        })

    } catch (error) {
        console.log("Something went wrong at user.controller.js at blog.controller.js at createBlog :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const deleteBlog = async (req, res) => {
    try {
        const { blogId } = req.body;

        const deleteBlog = await Blog.findByIdAndDelete(blogId);
        if (!deleteBlog) {
            return res
                .status(404)
                .json({
                    message: "Failed to delete the blog, please try again later",
                    success: false
                });
        }

        return res
            .status(200)
            .json({
                message: "Blog deleted successfully",
                success: true
            });

    } catch (error) {
        console.log("Something went wrong blog.controller.js at deleteBlog :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const getBlogById = async (req, res) => {
    try {
        const blogId = req.params.id;

        const blog = await Blog.findById(blogId).populate("author");

        if (!blog) {
            return res
                .status(404)
                .json({
                    message: "Blog not found, please try again later",
                    success: false
                });
        }

        return res
            .status(200)
            .json({
                blog,
                message: "Blog fetched successfylly",
                success: true
            });
    } catch (error) {
        console.log("Something went wrong at blog.controller.js at blogById :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().populate("author");
        if (!blogs) {
            return res.status(404).json({
                message: "Unable to fetch the blogs",
                success: false
            })
        }
        return res.status(200).json({
            blogs,
            message: "Blogs fetehed successfully",
            success: true
        });
    } catch (error) {
        console.log("Something went wrong at blog.controller.js at getAllBlogs :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const handlePublish = async (req, res) => {
    try {
        const { blogId, status } = req.body;

        if (!blogId || typeof status !== 'boolean') {
            return res.status(400).json({
                message: "Invalid input: 'blogId' and 'status' are required",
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
                message: "Blog not found",
                success: false
            });
        }

        return res.status(200).json({
            message: `Blog has been ${status ? 'published' : 'unpublished'} successfully`,
            blog: updatedBlog,
            success: true
        });

    } catch (error) {
        console.error("Something went wrong in blog.controller.js at handlePublish:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};


export const handleGenerate = async (req, res) => {
    try {
        const { title } = req.body;
        
        const content = await main(title);
        if (!content) {
            return res.status(404).json({
                message: "Failed to generate the content",
                success: false
            })
        }
        return res.status(202).json({
            content,
            message: "Text created successfully with AI",
            success: true
        })
    } catch (error) {
        console.error("Something went wrong in blog.controller.js at handlePublish:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
