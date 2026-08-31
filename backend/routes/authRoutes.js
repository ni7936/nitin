import express from "express";

import {
    registerUser,
    loginUser,
    createAdmin
} from "../controllers/authController.js";

const router = express.Router();


// Register Student
router.post(
    "/register",
    registerUser
);


// Login
router.post(
    "/login",
    loginUser
);


// Create Admin
router.post(
    "/create-admin",
    createAdmin
);


export default router;