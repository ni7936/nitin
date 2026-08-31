import Quiz from "../models/Quiz.js";
import Course from "../models/Course.js";
import QuizResult from "../models/QuizResult.js";


// ================= CREATE QUIZ =================

export const createQuiz = async (req, res) => {
    try {
        const {
            courseId,
            title,
            description,
            duration
        } = req.body;

        if (!courseId || !title) {
            return res.status(400).json({
                message: "Course ID and quiz title are required"
            });
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const quiz = await Quiz.create({
            course: courseId,
            title,
            description,
            duration
        });

        res.status(201).json({
            message: "Quiz created successfully",
            quiz
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ================= ADD QUESTION =================

export const addQuestion = async (req, res) => {
    try {
        const { quizId } = req.params;

        const {
            question,
            options,
            correctAnswer
        } = req.body;

        if (
            !question ||
            !options ||
            !correctAnswer
        ) {
            return res.status(400).json({
                message: "All question fields are required"
            });
        }

        if (!Array.isArray(options) || options.length < 2) {
            return res.status(400).json({
                message: "At least 2 options are required"
            });
        }

        const quiz = await Quiz.findById(quizId);

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        quiz.questions.push({
            question,
            options,
            correctAnswer
        });

        await quiz.save();

        res.status(200).json({
            message: "Question added successfully",
            quiz
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ================= GET QUIZ =================

export const getQuiz = async (req, res) => {
    try {
        const { quizId } = req.params;

        const quiz = await Quiz.findById(quizId)
            .populate("course", "title");

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        res.status(200).json({
            message: "Quiz fetched successfully",
            quiz
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ================= SUBMIT QUIZ =================

export const submitQuiz = async (req, res) => {
    try {
        const studentId = req.user.id;
        const { quizId } = req.params;
        const { answers } = req.body;

        if (!Array.isArray(answers)) {
            return res.status(400).json({
                message: "Answers must be an array"
            });
        }

        const quiz = await Quiz.findById(quizId);

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        let score = 0;

        quiz.questions.forEach((question, index) => {
            if (answers[index] === question.correctAnswer) {
                score++;
            }
        });

        const totalQuestions = quiz.questions.length;

        const percentage =
            totalQuestions > 0
                ? (score / totalQuestions) * 100
                : 0;

        const passed = percentage >= 40;

        const result = await QuizResult.create({
            student: studentId,
            quiz: quizId,
            score,
            totalQuestions,
            percentage,
            passed
        });

        res.status(200).json({
            message: "Quiz submitted successfully",
            result
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};