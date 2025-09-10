import express from "express";
import { addComment, approvingComment, getAllComments, getCommentsById, getUserComments, removeComment } from "../controllers/comment.controller.js";
import { protectedRoute } from "../middlewares/auth.middleware.js";

const route = express.Router();

route.post("/delete",removeComment);
route.post("/approve",approvingComment);
route.get("/all",getAllComments);
route.get("/usercomments",protectedRoute,getUserComments);
route.post("/add/:id",addComment);
route.get("/:id",getCommentsById);

export default route;