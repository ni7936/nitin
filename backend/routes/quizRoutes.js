import express from "express";

import {
    createQuiz,
    addQuestion,
    getQuiz,
    submitQuiz
} from "../controllers/quizController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();


// Admin create quiz
router.post(
    "/create",
    authMiddleware,
    adminMiddleware,
    createQuiz
);


// Admin add question
router.post(
    "/:quizId/question",
    authMiddleware,
    adminMiddleware,
    addQuestion
);


// Student/Admin get quiz
router.get(
    "/:quizId",
    authMiddleware,
    getQuiz
);


// Student submit quiz
router.post(
    "/:quizId/submit",
    authMiddleware,
    submitQuiz
);

export default router;