import express from "express";
import { askAI } from "../controllers/aiController.js";
import optionalAuthMiddleware from "../middleware/optionalAuthMiddleware.js";

const router = express.Router();

router.post(
    "/ask",
    optionalAuthMiddleware,
    askAI
);

export default router;
