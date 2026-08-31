import express from "express";

import {
    uploadContent,
    getCourseContent
} from "../controllers/contentController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();


// Admin upload
router.post(
    "/upload",
    authMiddleware,
    adminMiddleware,
    upload.single("file"),
    uploadContent
);


// Get course content
router.get(
    "/course/:courseId",
    authMiddleware,
    getCourseContent
);

export default router;