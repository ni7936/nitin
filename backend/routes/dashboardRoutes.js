import express from "express";

import {
    getStudentDashboard
} from "../controllers/dashboardController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();


// Student Dashboard
router.get(
    "/student",
    authMiddleware,
    getStudentDashboard
);

export default router;