import express from "express";

import {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    addModule,
    deleteModule,
    addLesson,
    deleteLesson,
    updateLesson
} from "../controllers/courseController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();


// ================= GET ALL COURSES =================

router.get(
    "/",
    getCourses
);


// ================= GET COURSE BY ID =================

router.get(
    "/:id",
    getCourseById
);


// ================= CREATE COURSE =================

router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    createCourse
);


// ================= UPDATE COURSE =================

router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    updateCourse
);


// ================= DELETE COURSE =================

router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    deleteCourse
);


// =====================================================
//                  COURSE CONTENT
// =====================================================


// ================= ADD MODULE =================

router.post(
    "/:id/modules",
    authMiddleware,
    adminMiddleware,
    addModule
);


// ================= DELETE MODULE =================

router.delete(
    "/:id/modules/:moduleId",
    authMiddleware,
    adminMiddleware,
    deleteModule
);


// ================= ADD LESSON =================

router.post(
    "/:id/modules/:moduleId/lessons",
    authMiddleware,
    adminMiddleware,
    addLesson
);


// ================= DELETE LESSON =================

router.delete(
    "/:id/modules/:moduleId/lessons/:lessonId",
    authMiddleware,
    adminMiddleware,
    deleteLesson
);


// ================= UPDATE LESSON =================

router.put(
    "/:id/modules/:moduleId/lessons/:lessonId",
    authMiddleware,
    adminMiddleware,
    updateLesson
);


export default router;