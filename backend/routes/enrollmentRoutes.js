import express from "express";

import {
    enrollCourse,
    getMyCourses,
    updateProgress
} from "../controllers/enrollmentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();


// ================= STUDENT ENROLL =================

router.post(
    "/enroll",
    authMiddleware,
    enrollCourse
);


// ================= MY COURSES =================

router.get(
    "/my-courses",
    authMiddleware,
    getMyCourses
);


// ================= UPDATE COURSE PROGRESS =================

router.put(
    "/progress/:courseId",
    authMiddleware,
    updateProgress
);


export default router;