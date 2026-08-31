import mongoose from "mongoose";

const quizResultSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Quiz",
            required: true
        },

        score: {
            type: Number,
            required: true
        },

        totalQuestions: {
            type: Number,
            required: true
        },

        percentage: {
            type: Number,
            required: true
        },

        passed: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const QuizResult = mongoose.model(
    "QuizResult",
    quizResultSchema
);

export default QuizResult;