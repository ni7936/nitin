import Course from "../models/Course.js";


// =====================================================
// CREATE COURSE
// =====================================================

export const createCourse = async (req, res) => {
    try {
        const {
            title,
            description,
            instructor,
            price,
            category,
            thumbnail
        } = req.body;

        if (!title || !description || !category) {
            return res.status(400).json({
                message:
                    "Title, description and category are required"
            });
        }

        const course = await Course.create({
            title: title.trim(),
            description: description.trim(),
            instructor:
                instructor?.trim() || "AI Learn",
            price: Number(price) || 0,
            category: category.trim(),
            thumbnail:
                thumbnail?.trim() || "",
            modules: []
        });

        return res.status(201).json({
            message: "Course created successfully",
            course
        });

    } catch (error) {
        console.log("Create Course Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// =====================================================
// GET ALL COURSES
// =====================================================

export const getCourses = async (req, res) => {
    try {
        const courses = await Course
            .find()
            .sort({
                createdAt: -1
            });

        return res.status(200).json({
            message:
                "Courses fetched successfully",
            courses
        });

    } catch (error) {
        console.log("Get Courses Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// =====================================================
// GET COURSE BY ID
// =====================================================

export const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;

        console.log("Getting Course ID:", id);

        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        console.log(
            "Course Modules:",
            course.modules?.length || 0
        );

        return res.status(200).json({
            message:
                "Course fetched successfully",
            course
        });

    } catch (error) {
        console.log(
            "Get Course By ID Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// =====================================================
// UPDATE COURSE
// =====================================================

export const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedCourse =
            await Course.findByIdAndUpdate(
                id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!updatedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            message:
                "Course updated successfully",
            course: updatedCourse
        });

    } catch (error) {
        console.log(
            "Update Course Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// =====================================================
// DELETE COURSE
// =====================================================

export const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedCourse =
            await Course.findByIdAndDelete(id);

        if (!deletedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            message:
                "Course deleted successfully"
        });

    } catch (error) {
        console.log(
            "Delete Course Error:",
            error
        );

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// =====================================================
//                    COURSE CONTENT
// =====================================================


// =====================================================
// ADD MODULE
// =====================================================

export const addModule = async (req, res) => {
    try {
        const { id } = req.params;
        const { title } = req.body;

        console.log(
            "ADD MODULE - Course ID:",
            id
        );

        console.log(
            "ADD MODULE - Title:",
            title
        );

        if (!title || !title.trim()) {
            return res.status(400).json({
                message:
                    "Module title is required"
            });
        }

        const course =
            await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                message:
                    "Course not found for this ID"
            });
        }

        // Make sure modules array exists
        if (!Array.isArray(course.modules)) {
            course.modules = [];
        }

        const newModule = {
            title: title.trim(),
            lessons: []
        };

        course.modules.push(newModule);

        await course.save();

        console.log(
            "MODULE SAVED:",
            course.modules
        );

        return res.status(201).json({
            message:
                "Module added successfully",
            course
        });

    } catch (error) {
        console.log(
            "ADD MODULE ERROR:",
            error
        );

        return res.status(500).json({
            message:
                "Failed to add module",
            error: error.message
        });
    }
};


// =====================================================
// DELETE MODULE
// =====================================================

export const deleteModule = async (req, res) => {
    try {
        const {
            id,
            moduleId
        } = req.params;

        console.log(
            "DELETE MODULE:",
            id,
            moduleId
        );

        const course =
            await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                message:
                    "Course not found"
            });
        }

        const module =
            course.modules.id(moduleId);

        if (!module) {
            return res.status(404).json({
                message:
                    "Module not found"
            });
        }

        module.deleteOne();

        await course.save();

        return res.status(200).json({
            message:
                "Module deleted successfully",
            course
        });

    } catch (error) {
        console.log(
            "Delete Module Error:",
            error
        );

        return res.status(500).json({
            message:
                "Failed to delete module",
            error: error.message
        });
    }
};


// =====================================================
// ADD LESSON
// =====================================================

export const addLesson = async (req, res) => {
    try {
        const {
            id,
            moduleId
        } = req.params;

        const {
            title,
            type,
            videoUrl,
            pdfUrl,
            notes,
            duration
        } = req.body;

        console.log(
            "ADD LESSON:",
            id,
            moduleId,
            title
        );

        if (!title || !title.trim()) {
            return res.status(400).json({
                message:
                    "Lesson title is required"
            });
        }

        const course =
            await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                message:
                    "Course not found"
            });
        }

        const module =
            course.modules.id(moduleId);

        if (!module) {
            return res.status(404).json({
                message:
                    "Module not found"
            });
        }

        module.lessons.push({
            title: title.trim(),
            type: type || "Video",
            videoUrl: videoUrl || "",
            pdfUrl: pdfUrl || "",
            notes: notes || "",
            duration: duration || ""
        });

        await course.save();

        return res.status(201).json({
            message:
                "Lesson added successfully",
            course
        });

    } catch (error) {
        console.log(
            "Add Lesson Error:",
            error
        );

        return res.status(500).json({
            message:
                "Failed to add lesson",
            error: error.message
        });
    }
};


// =====================================================
// DELETE LESSON
// =====================================================

export const deleteLesson = async (req, res) => {
    try {
        const {
            id,
            moduleId,
            lessonId
        } = req.params;

        const course =
            await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                message:
                    "Course not found"
            });
        }

        const module =
            course.modules.id(moduleId);

        if (!module) {
            return res.status(404).json({
                message:
                    "Module not found"
            });
        }

        const lesson =
            module.lessons.id(lessonId);

        if (!lesson) {
            return res.status(404).json({
                message:
                    "Lesson not found"
            });
        }

        lesson.deleteOne();

        await course.save();

        return res.status(200).json({
            message:
                "Lesson deleted successfully",
            course
        });

    } catch (error) {
        console.log(
            "Delete Lesson Error:",
            error
        );

        return res.status(500).json({
            message:
                "Failed to delete lesson",
            error: error.message
        });
    }
};


// =====================================================
// UPDATE LESSON
// =====================================================

export const updateLesson = async (req, res) => {
    try {
        const {
            id,
            moduleId,
            lessonId
        } = req.params;

        const course =
            await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                message:
                    "Course not found"
            });
        }

        const module =
            course.modules.id(moduleId);

        if (!module) {
            return res.status(404).json({
                message:
                    "Module not found"
            });
        }

        const lesson =
            module.lessons.id(lessonId);

        if (!lesson) {
            return res.status(404).json({
                message:
                    "Lesson not found"
            });
        }

        if (req.body.title !== undefined) {
            lesson.title =
                req.body.title;
        }

        if (req.body.type !== undefined) {
            lesson.type =
                req.body.type;
        }

        if (req.body.videoUrl !== undefined) {
            lesson.videoUrl =
                req.body.videoUrl;
        }

        if (req.body.pdfUrl !== undefined) {
            lesson.pdfUrl =
                req.body.pdfUrl;
        }

        if (req.body.notes !== undefined) {
            lesson.notes =
                req.body.notes;
        }

        if (req.body.duration !== undefined) {
            lesson.duration =
                req.body.duration;
        }

        await course.save();

        return res.status(200).json({
            message:
                "Lesson updated successfully",
            course
        });

    } catch (error) {
        console.log(
            "Update Lesson Error:",
            error
        );

        return res.status(500).json({
            message:
                "Failed to update lesson",
            error: error.message
        });
    }
};