import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        type: {
            type: String,
            enum: ["Video", "Notes", "PDF", "Quiz", "Project"],
            default: "Video"
        },

        videoUrl: {
            type: String,
            default: ""
        },

        pdfUrl: {
            type: String,
            default: ""
        },

        notes: {
            type: String,
            default: ""
        },

        duration: {
            type: String,
            default: ""
        }
    },
    {
        _id: true
    }
);


const moduleSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        lessons: {
            type: [lessonSchema],
            default: []
        }
    },
    {
        _id: true
    }
);


const courseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        instructor: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            default: 0
        },

        thumbnail: {
            type: String,
            default: ""
        },

        category: {
            type: String,
            required: true
        },

        // ================= COURSE CONTENT =================

        modules: {
            type: [moduleSchema],
            default: []
        }
    },

    {
        timestamps: true
    }
);


const Course = mongoose.model(
    "Course",
    courseSchema
);

export default Course;