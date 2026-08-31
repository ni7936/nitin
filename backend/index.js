import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

import { createAdmin } from "./controllers/authController.js";

dotenv.config();

const app = express();


// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());


// ================= STATIC FILES =================

app.use(
    "/uploads",
    express.static("uploads")
);


// ================= SERVER TEST =================

app.get("/api/server-test", (req, res) => {
    res.json({
        message: "THIS IS THE CURRENT SERVER"
    });
});


// ================= AUTH ROUTES =================

app.use(
    "/api/auth",
    authRoutes
);


// ================= CREATE ADMIN =================

app.post(
    "/api/auth/create-admin-direct",
    createAdmin
);


// ================= AUTH TEST =================

app.get(
    "/api/auth/test",
    (req, res) => {
        res.json({
            message: "Auth route is working"
        });
    }
);


// ================= COURSE TEST =================

app.get(
    "/api/courses-test",
    (req, res) => {
        res.json({
            message: "Course route is working"
        });
    }
);


// ================= OTHER ROUTES =================

app.use(
    "/api/student",
    studentRoutes
);

app.use(
    "/api/courses",
    courseRoutes
);

app.use(
    "/api/enrollment",
    enrollmentRoutes
);

app.use(
    "/api/content",
    contentRoutes
);

app.use(
    "/api/quiz",
    quizRoutes
);

app.use(
    "/api/dashboard",
    dashboardRoutes
);


// ================= AI ROUTES =================

app.use(
    "/api/ai",
    aiRoutes
);


// ================= MAIN TEST ROUTE =================

app.get(
    "/",
    (req, res) => {
        res.send(
            "AI Student Learning Platform Backend is Running 🚀"
        );
    }
);


// ================= MONGODB =================

mongoose
    .connect(process.env.DB_URL)
    .then(() => {

        console.log(
            "MongoDB Connected Successfully ✅"
        );

        app.listen(
            process.env.PORT || 5000,
            () => {

                console.log(
                    `Server running on http://localhost:${process.env.PORT || 5000}`
                );

            }
        );

    })
    .catch((error) => {

        console.log(
            "MongoDB Connection Error ❌"
        );

        console.log(error);

    });