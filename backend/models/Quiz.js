import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },

    options: {
        type: [String],
        required: true
    },

    correctAnswer: {
        type: String,
        required: true
    }
});

const quizSchema = new mongoose.Schema(
    {
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true
        },

        title: {
            type: String,
            required: true
        },

        description: {
            type: String,
            default: ""
        },

        questions: {
            type: [questionSchema],
            default: []
        },

        duration: {
            type: Number,
            default: 30
        }
    },
    {
        timestamps: true
    }
);

const Quiz = mongoose.model("Quiz", quizSchema);

export default Quiz;