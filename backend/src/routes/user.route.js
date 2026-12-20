import express from "express";
import {
    userLogin,
    userLogout
} from "../controllers/user.controller.js";

import { protectedRoute } from "../middlewares/auth.middleware.js";

const route = express.Router();

route.post("/login", userLogin);
route.post("/logout", protectedRoute, userLogout);

export default route;