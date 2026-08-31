import CourseContent from "../models/CourseContent.js";
import Course from "../models/Course.js";


// ================= UPLOAD CONTENT =================

export const uploadContent = async (req, res) => {
    try {
        const {
            courseId,
            title,
            description,
            type
        } = req.body;

        if (!courseId || !title || !type) {
            return res.status(400).json({
                message: "Course ID, title and type are required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a file"
            });
        }

        if (!["video", "pdf"].includes(type)) {
            return res.status(400).json({
                message: "Type must be video or pdf"
            });
        }

        // Check course
        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const content = await CourseContent.create({
            course: courseId,
            title,
            description,
            type,
            fileUrl: `/uploads/${req.file.filename}`
        });

        res.status(201).json({
            message: "Course content uploaded successfully",
            content
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ================= GET COURSE CONTENT =================

export const getCourseContent = async (req, res) => {
    try {
        const { courseId } = req.params;

        const contents = await CourseContent.find({
            course: courseId
        }).sort({
            createdAt: 1
        });

        res.status(200).json({
            message: "Course content fetched successfully",
            contents
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};