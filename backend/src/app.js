import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());
app.use(cors());


// routes
import userRoutes from "./routes/user.route.js"
import CommentRoutes from "./routes/comment.route.js"
import BlogRoutes from "./routes/blog.route.js"

app.use("/api/user", userRoutes);
app.use("/api/comment", CommentRoutes);
app.use("/api/blog", BlogRoutes);


export default app;
