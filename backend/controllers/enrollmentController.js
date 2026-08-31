import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";


// ================= ENROLL COURSE =================

export const enrollCourse = async (req, res) => {
    try {
        const studentId = req.user.id;
        const { courseId } = req.body;

        if (!courseId) {
            return res.status(400).json({
                message: "Course ID is required"
            });
        }

        // Check course exists
        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        // Check already enrolled
        const existingEnrollment = await Enrollment.findOne({
            student: studentId,
            course: courseId
        });

        if (existingEnrollment) {
            return res.status(400).json({
                message: "Already enrolled in this course"
            });
        }

        // Create enrollment
        const enrollment = await Enrollment.create({
            student: studentId,
            course: courseId
        });

        res.status(201).json({
            message: "Course enrollment successful",
            enrollment
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ================= MY COURSES =================

export const getMyCourses = async (req, res) => {
    try {
        const studentId = req.user.id;

        const enrollments = await Enrollment.find({
            student: studentId
        })
            .populate("course")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "My courses fetched successfully",
            courses: enrollments
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ================= UPDATE COURSE PROGRESS =================

export const updateProgress = async (req, res) => {
    try {
        const studentId = req.user.id;
        const { courseId } = req.params;
        const { progress } = req.body;

        // Check progress value
        if (
            progress === undefined ||
            progress < 0 ||
            progress > 100
        ) {
            return res.status(400).json({
                message: "Progress must be between 0 and 100"
            });
        }

        // Find student's enrollment
        const enrollment = await Enrollment.findOneAndUpdate(
            {
                student: studentId,
                course: courseId
            },
            {
                progress: progress,
                completed: progress === 100
            },
            {
                new: true
            }
        );

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        res.status(200).json({
            message: "Progress updated successfully",
            enrollment
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};