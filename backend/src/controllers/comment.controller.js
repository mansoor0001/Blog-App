
import { model } from "mongoose";
import { Blog } from "../models/blog.model.js";
import { Comment } from "../models/comment.model.js";

export const addComment = async (req, res) => {
    try {
        const { name, comment } = req.body;
        const blogId = req.params.id;

        if ([name, comment, blogId.toString()].some((field) => field.trim() === "")) {
            return res.status(404).json({
                message: "Please provide your name and comment to continue.",
                success: false
            })
        };

        const blog = await Blog.findById(blogId).populate("author");

        if (!blog) {
            return res.status(404).json({
                message: "The requested blog was not found. Unable to add your comment.",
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
                message: "Your comment could not be added. Please try again.",
                success: false
            })
        };

        return res.status(201).json({
            message: "Your comment has been added successfully.",
            success: true
        })

    } catch (error) {
        console.log("Something went wrong at comment.controller.js at addComment:", error);
        return res.status(500).json({
            message: "Unable to add your comment due to a server error. Please try again later.",
            success: false
        })
    }
}

export const removeComment = async (req, res) => {
    try {
        const { commentId } = req.body;

        if (!commentId) {
            return res.status(400).json({
                message: "A valid comment ID is required to delete the comment.",
                success: false
            })
        }

        const removeComment = await Comment.findByIdAndDelete(commentId);

        if (!removeComment) {
            return res.status(404).json({
                message: "The requested comment was not found.",
                success: false
            });
        }

        return res.status(200).json({
            removeComment,
            message: "The comment has been deleted successfully.",
            success: true
        });

    } catch (error) {
        console.log("Something went wrong at comment.controller.js at removeComment:", error);
        return res.status(500).json({
            message: "Unable to delete the comment due to a server error. Please try again later.",
            success: false
        })
    }
}

export const approvingComment = async (req, res) => {
    try {
        const { isApprove, commentId } = req.body;

        const approvingComment = await Comment.findByIdAndUpdate(
            commentId,
            { isApprove },
            { new: true, runValidators: true }
        ).populate("blog");

        if (!approvingComment) {
            return res.status(404).json({
                message: "The requested comment was not found.",
                success: false
            });
        }

        if (isApprove) {
            return res.status(200).json({
                approvingComment,
                message: "The comment has been approved successfully.",
                success: true
            });
        }

        return res.status(200).json({
            approvingComment,
            message: "The comment has been unapproved successfully.",
            success: false
        });

    } catch (error) {
        console.log("Something went wrong at comment.controller.js at approvingComment:", error);
        return res.status(500).json({
            message: "Unable to update the comment status due to a server error. Please try again later.",
            success: false
        })
    }
}

export const getAllComments = async (req, res) => {
    try {
        const allComments = await Comment.find().populate("blog");

        if (!allComments) {
            return res.status(404).json({
                message: "No comments could be retrieved. Please try again later.",
                success: false
            })
        };

        return res.status(200).json({
            allComments,
            message: "All comments have been retrieved successfully.",
            success: true
        });

    } catch (error) {
        console.log("Something went wrong at comment.controller.js at getAllComments:", error);

        return res.status(500).json({
            message: "Unable to retrieve comments due to a server error. Please try again later.",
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
                message: "No comments could be retrieved for this blog.",
                success: false
            })
        };

        return res.status(200).json({
            comments,
            message: "Comments for this blog have been retrieved successfully.",
            success: true
        });

    } catch (error) {
        console.log("Something went wrong at comment.controller.js at getCommentsById:", error);

        return res.status(500).json({
            message: "Unable to retrieve comments for this blog due to a server error.",
            success: false
        })
    }
}

export const getUserComments = async (req, res) => {
    try {
        const userId = req.user;

        const allComments = await Comment.find({ user: userId }).populate("blog");

        if (!allComments) {
            return res.status(404).json({
                message: "Unable to retrieve your comments. Please try again later.",
                success: false
            })
        }

        return res.status(200).json({
            allComments,
            message: "Your comments have been retrieved successfully.",
            success: true
        })
    } catch (error) {
        console.log("Something went wrong at comment.controller.js at getUserComments:", error);
        return res.status(500).json({
            message: "Unable to retrieve your comments due to a server error. Please try again later.",
            success: false
        })
    }
}
