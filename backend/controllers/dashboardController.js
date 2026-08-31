import Enrollment from "../models/Enrollment.js";
import QuizResult from "../models/QuizResult.js";


// ================= STUDENT DASHBOARD =================

export const getStudentDashboard = async (req, res) => {
    try {
        const studentId = req.user.id;

        // Get enrolled courses
        const enrollments = await Enrollment.find({
            student: studentId
        }).populate(
            "course",
            "title category instructor"
        );

        // Get quiz results
        const quizResults = await QuizResult.find({
            student: studentId
        }).populate(
            "quiz",
            "title"
        );

        // Total courses
        const totalCourses = enrollments.length;

        // Total quizzes
        const totalQuizzes = quizResults.length;

        // Passed quizzes
        const passedQuizzes = quizResults.filter(
            (result) => result.passed
        ).length;

        // Average score
        let averageScore = 0;

        if (totalQuizzes > 0) {
            const totalPercentage = quizResults.reduce(
                (total, result) => total + result.percentage,
                0
            );

            averageScore =
                totalPercentage / totalQuizzes;
        }

        res.status(200).json({
            message: "Dashboard data fetched successfully",

            statistics: {
                totalCourses,
                totalQuizzes,
                passedQuizzes,
                averageScore: Number(
                    averageScore.toFixed(2)
                )
            },

            courses: enrollments,

            quizHistory: quizResults
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};