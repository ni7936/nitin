import mongoose from "mongoose";

const courseContentSchema = new mongoose.Schema(
    {
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        type: {
            type: String,
            enum: ["video", "pdf"],
            required: true
        },

        fileUrl: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const CourseContent = mongoose.model(
    "CourseContent",
    courseContentSchema
);

export default CourseContent;