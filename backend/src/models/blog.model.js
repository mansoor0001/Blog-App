import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema({
    author: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    },
    thumbnail: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true
    },
    publish: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

export const Blog = mongoose.model("Blog", blogSchema);