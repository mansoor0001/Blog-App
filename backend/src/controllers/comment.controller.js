import { model } from "mongoose";
import { Blog } from "../models/blog.model.js";
import { Comment } from "../models/comment.model.js";

export const addComment = async (req, res) => {
    try {
        const { name, comment } = req.body;
        const blogId = req.params.id;

        if ([name, comment, blogId.toString()].some((field) => field.trim() === "")) {
            return res.status(404).json({
                message: "All fields are mandatory to fill",
                success: false
            })
        };
        const blog = await Blog.findById(blogId).populate("author");
        
        if (!blog) {
            return res.status(404).json({
                message: "Unable to add comment, please try again later",
                success: false
            })
        };

        const addComment = await Comment.create({
            name,
            comment,
            blog: blogId,
            approve: true,
            user: blog?.author?._id
        })
        if (!addComment) {
            return res.status(404).json({
                message: "Unable to add comment, please try again later",
                success: false
            })
        };
        return res.status(201).json({
            message: "Comment added successfully",
            success: true
        })

    } catch (error) {
        console.log("Something went wrong at comment.controller.js at addComment :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }

}

export const removeComment = async (req, res) => {
    try {
        const { commentId } = req.body;

        if (!commentId) {
            return res.status(404).json({
                message: "Unable to delete the comment, please try again later",
                success: false
            })
        }

        const removeComment = await Comment.findByIdAndDelete(commentId);
        if (!removeComment) {
            return res
                .status(404)
                .json({
                    message: "Comment not found",
                    success: false
                });
        }

        return res
            .status(200)
            .json({
                removeComment,
                message: "Comment deleted",
                success: true
            });


    } catch (error) {
        console.log("Something went wrong at comment.controller.js at removeComment :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const approvingComment = async (req, res) => {
    try {
        const { isApprove, commentId } = req.body;
        const approvingComment = await Comment.findByIdAndUpdate(commentId, { isApprove }, { new: true, runValidators: true }).populate("blog");
        
        if (!approvingComment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (isApprove) {
            return res
                .status(200)
                .json({
                    approvingComment,
                    message: "Comment approved successfully",
                    success: true
                });
        }
        return res
            .status(200)
            .json({
                approvingComment,
                message: "Comment unapproved successfully",
                success: false
            });


    } catch (error) {
        console.log("Something went wrong at comment.controller.js at approvingComment :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const getAllComments = async (req, res) => {
    try {
        const allComments = await Comment.find().populate("blog");
        if (!allComments) {
            return res.status(404).json({
                message: "Unable to fetch the comments, please try again later",
                success: false
            })
        };

        return res.status(202).json({
            allComments,
            message: "All comments fetched successfully",
            success: true
        });

    } catch (error) {
        console.log("Something went wrong at user.controller.js at comment.controller.js at getAllComments :", error);

        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const getCommentsById = async (req, res) => {
    try {
        const blogId = req.params.id;
        const comments = await Comment.find({ blog: blogId }).populate("blog");
        if (!comments) {
            return res.status(404).json({
                message: "Unable to fetch the comments, please try again later",
                success: false
            })
        };

        return res.status(202).json({
            comments,
            message: "All comments fetched successfully",
            success: true
        });

    } catch (error) {
        console.log("Something went wrong at user.controller.js at comment.controller.js at getCommentsById :", error);

        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}

export const getUserComments = async (req, res) => {
    try {
        const userId = req.user;
        
        const allComments = await Comment.find({ user: userId }).populate("blog")
        if (!allComments) {
            return res.status(404).json({
                message: "Unable to get all comments, please try again later",
                success: false
            })
        }

        return res
            .status(200)
            .json({
                allComments,
                message: "User comments fetched successfully",
                success: true
            })
    } catch (error) {
        console.log("Something went wrong at comment.controller.js at userComment :", error);
        return res.status(404).json({
            message: "Internal server failure",
            success: false
        })
    }
}