import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    comment: {
        type: String,
        required: true,
        trim: true
    },
    blog: {
        type: mongoose.Types.ObjectId,
        ref: "Blog"
    },
    isApprove: {
        type: Boolean,
        default: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }

},{timestamps : true})

export const Comment = mongoose.model("Comment", commentSchema);