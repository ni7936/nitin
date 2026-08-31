import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

function ManageCourseContent() {
    const { id } = useParams();

    // =========================
    // COURSE STATES
    // =========================

    const [course, setCourse] = useState(null);
    const [modules, setModules] = useState([]);

    // =========================
    // MODULE STATES
    // =========================

    const [moduleTitle, setModuleTitle] = useState("");

    // =========================
    // LESSON STATES
    // =========================

    const [lessonTitle, setLessonTitle] = useState("");
    const [lessonType, setLessonType] = useState("Video");
    const [videoUrl, setVideoUrl] = useState("");
    const [pdfUrl, setPdfUrl] = useState("");
    const [duration, setDuration] = useState("");
    const [notes, setNotes] = useState("");

    const [selectedModule, setSelectedModule] = useState("");

    // =========================
    // COMMON STATES
    // =========================

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // =====================================================
    // AUTH CONFIG
    // =====================================================

    const getConfig = useCallback(() => {
        const token = localStorage.getItem("token");

        return {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        };
    }, []);

    // =====================================================
    // FETCH COURSE
    // =====================================================

    const fetchCourse = useCallback(async () => {
        if (!id) return;

        try {
            setLoading(true);
            setError("");

            const response = await API.get(`/courses/${id}`);

            console.log("Course Response:", response.data);

            const data = response.data.course || response.data;

            setCourse(data);

            const courseModules = Array.isArray(data.modules)
                ? data.modules
                : [];

            setModules(courseModules);

            // Agar selected module abhi available nahi hai
            // to first module automatically select karo
            if (courseModules.length > 0) {
                setSelectedModule((previous) => {
                    const exists = courseModules.some(
                        (module) => module._id === previous
                    );

                    return exists
                        ? previous
                        : courseModules[0]._id;
                });
            } else {
                setSelectedModule("");
            }

        } catch (err) {
            console.log(
                "Fetch Course Error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Unable to load course"
            );
        } finally {
            setLoading(false);
        }
    }, [id]);

    // =====================================================
    // LOAD COURSE
    // =====================================================

    useEffect(() => {
        fetchCourse();
    }, [fetchCourse]);

    // =====================================================
    // ADD MODULE
    // =====================================================

    const addModule = async () => {
        if (!moduleTitle.trim()) {
            alert("Please enter module title");
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login as admin first");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            console.log("Adding Module:", moduleTitle);

            const response = await API.post(
                `/courses/${id}/modules`,
                {
                    title: moduleTitle.trim()
                },
                getConfig()
            );

            console.log(
                "Add Module Response:",
                response.data
            );

            setModuleTitle("");

            // Database se latest modules fetch
            await fetchCourse();

            setMessage("Module added successfully!");

        } catch (err) {
            console.log(
                "Add Module Error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Failed to add module"
            );
        } finally {
            setSaving(false);
        }
    };

    // =====================================================
    // DELETE MODULE
    // =====================================================

    const deleteModule = async (moduleId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this module and all its lessons?"
        );

        if (!confirmDelete) {
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login as admin first");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const response = await API.delete(
                `/courses/${id}/modules/${moduleId}`,
                getConfig()
            );

            console.log(
                "Delete Module Response:",
                response.data
            );

            if (selectedModule === moduleId) {
                setSelectedModule("");
            }

            await fetchCourse();

            setMessage(
                "Module deleted successfully!"
            );

        } catch (err) {
            console.log(
                "Delete Module Error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Failed to delete module"
            );
        } finally {
            setSaving(false);
        }
    };

    // =====================================================
    // ADD LESSON
    // =====================================================

    const addLesson = async () => {
        if (!lessonTitle.trim()) {
            alert("Please enter lesson title");
            return;
        }

        if (!selectedModule) {
            alert("Please select a module");
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login as admin first");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const response = await API.post(
                `/courses/${id}/modules/${selectedModule}/lessons`,
                {
                    title: lessonTitle.trim(),
                    type: lessonType,
                    videoUrl: videoUrl.trim(),
                    pdfUrl: pdfUrl.trim(),
                    duration: duration.trim(),
                    notes: notes.trim()
                },
                getConfig()
            );

            console.log(
                "Add Lesson Response:",
                response.data
            );

            // Clear lesson form
            setLessonTitle("");
            setLessonType("Video");
            setVideoUrl("");
            setPdfUrl("");
            setDuration("");
            setNotes("");

            await fetchCourse();

            setMessage(
                "Lesson added successfully!"
            );

        } catch (err) {
            console.log(
                "Add Lesson Error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Failed to add lesson"
            );
        } finally {
            setSaving(false);
        }
    };

    // =====================================================
    // DELETE LESSON
    // =====================================================

    const deleteLesson = async (
        moduleId,
        lessonId
    ) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this lesson?"
        );

        if (!confirmDelete) {
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login as admin first");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const response = await API.delete(
                `/courses/${id}/modules/${moduleId}/lessons/${lessonId}`,
                getConfig()
            );

            console.log(
                "Delete Lesson Response:",
                response.data
            );

            await fetchCourse();

            setMessage(
                "Lesson deleted successfully!"
            );

        } catch (err) {
            console.log(
                "Delete Lesson Error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Failed to delete lesson"
            );
        } finally {
            setSaving(false);
        }
    };

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {
        return (
            <div
                className="min-vh-100 d-flex justify-content-center align-items-center"
                style={{
                    background: "#f5f7fb"
                }}
            >
                <div className="text-center">
                    <div
                        className="spinner-border text-primary"
                        style={{
                            width: "3rem",
                            height: "3rem"
                        }}
                    ></div>

                    <h5 className="mt-3">
                        Loading Course Content...
                    </h5>
                </div>
            </div>
        );
    }

    // =====================================================
    // COURSE ERROR
    // =====================================================

    if (error && !course) {
        return (
            <div
                className="container py-5"
            >
                <div className="alert alert-danger">
                    ❌ {error}
                </div>

                <Link
                    to="/admin"
                    className="btn btn-primary"
                >
                    ← Back to Admin
                </Link>
            </div>
        );
    }

    // =====================================================
    // MAIN PAGE
    // =====================================================

    return (
        <div
            className="min-vh-100"
            style={{
                background: "#f5f7fb"
            }}
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <section
                style={{
                    background:
                        "linear-gradient(135deg, #111827, #2563eb)",
                    color: "white",
                    padding: "40px 0"
                }}
            >
                <div className="container">

                    <Link
                        to="/admin"
                        className="btn btn-light btn-sm mb-4"
                    >
                        ← Back to Admin
                    </Link>

                    <div className="d-flex align-items-center">

                        <div
                            className="rounded-4 me-3 d-flex align-items-center justify-content-center"
                            style={{
                                width: "65px",
                                height: "65px",
                                background:
                                    "rgba(255,255,255,0.15)",
                                fontSize: "32px"
                            }}
                        >
                            📚
                        </div>

                        <div>
                            <h1 className="fw-bold mb-1">
                                Manage Course Content
                            </h1>

                            <p className="mb-0 text-white-50">
                                {course?.title || "Course"}
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* =================================================
                CONTENT
            ================================================= */}

            <div className="container py-5">

                {/* SUCCESS MESSAGE */}

                {message && (
                    <div
                        className="alert alert-success shadow-sm"
                    >
                        ✅ {message}
                    </div>
                )}

                {/* ERROR MESSAGE */}

                {error && course && (
                    <div
                        className="alert alert-danger shadow-sm"
                    >
                        ❌ {error}
                    </div>
                )}

                <div className="row g-4">

                    {/* =================================================
                        LEFT SIDE
                    ================================================= */}

                    <div className="col-lg-5">

                        {/* ================= ADD MODULE ================= */}

                        <div
                            className="card border-0 shadow-sm"
                            style={{
                                borderRadius: "18px"
                            }}
                        >
                            <div className="card-body p-4">

                                <h3 className="fw-bold mb-4">
                                    ➕ Add Module
                                </h3>

                                <label className="form-label fw-semibold">
                                    Module Title
                                </label>

                                <input
                                    type="text"
                                    className="form-control form-control-lg mb-3"
                                    placeholder="Example: Introduction to DSA"
                                    value={moduleTitle}
                                    onChange={(e) =>
                                        setModuleTitle(
                                            e.target.value
                                        )
                                    }
                                />

                                <button
                                    type="button"
                                    className="btn btn-primary btn-lg w-100"
                                    onClick={addModule}
                                    disabled={saving}
                                >
                                    {saving
                                        ? "⏳ Saving..."
                                        : "➕ Add Module"
                                    }
                                </button>

                            </div>
                        </div>

                        {/* ================= ADD LESSON ================= */}

                        <div
                            className="card border-0 shadow-sm mt-4"
                            style={{
                                borderRadius: "18px"
                            }}
                        >
                            <div className="card-body p-4">

                                <h3 className="fw-bold mb-4">
                                    🎥 Add Lesson
                                </h3>

                                {/* LESSON TITLE */}

                                <label className="form-label fw-semibold">
                                    Lesson Title
                                </label>

                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Example: What is an Array?"
                                    value={lessonTitle}
                                    onChange={(e) =>
                                        setLessonTitle(
                                            e.target.value
                                        )
                                    }
                                />

                                {/* SELECT MODULE */}

                                <label className="form-label fw-semibold">
                                    Select Module
                                </label>

                                <select
                                    className="form-select form-select-lg mb-3"
                                    value={selectedModule}
                                    onChange={(e) =>
                                        setSelectedModule(
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="">
                                        Select Module
                                    </option>

                                    {modules.map(
                                        (module) => (
                                            <option
                                                key={module._id}
                                                value={module._id}
                                            >
                                                {module.title}
                                            </option>
                                        )
                                    )}
                                </select>

                                {/* NO MODULE MESSAGE */}

                                {modules.length === 0 && (
                                    <div className="alert alert-warning py-2">
                                        ⚠️ No modules available.
                                        Please add a module first.
                                    </div>
                                )}

                                {/* LESSON TYPE */}

                                <label className="form-label fw-semibold">
                                    Lesson Type
                                </label>

                                <select
                                    className="form-select mb-3"
                                    value={lessonType}
                                    onChange={(e) =>
                                        setLessonType(
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="Video">
                                        🎥 Video
                                    </option>

                                    <option value="Notes">
                                        📄 Notes
                                    </option>

                                    <option value="PDF">
                                        📕 PDF
                                    </option>

                                    <option value="Quiz">
                                        📝 Quiz
                                    </option>

                                    <option value="Project">
                                        💻 Project
                                    </option>
                                </select>

                                {/* VIDEO URL */}

                                {lessonType === "Video" && (
                                    <>
                                        <label className="form-label fw-semibold">
                                            Video URL
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            placeholder="https://youtube.com/..."
                                            value={videoUrl}
                                            onChange={(e) =>
                                                setVideoUrl(
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </>
                                )}

                                {/* PDF URL */}

                                {lessonType === "PDF" && (
                                    <>
                                        <label className="form-label fw-semibold">
                                            PDF File URL
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            placeholder="https://example.com/notes.pdf"
                                            value={pdfUrl}
                                            onChange={(e) =>
                                                setPdfUrl(
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </>
                                )}

                                {/* DURATION */}

                                <label className="form-label fw-semibold">
                                    Duration
                                </label>

                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Example: 20 min"
                                    value={duration}
                                    onChange={(e) =>
                                        setDuration(
                                            e.target.value
                                        )
                                    }
                                />

                                {/* NOTES */}

                                <label className="form-label fw-semibold">
                                    Advanced Notes / Study Material
                                </label>

                                <textarea
                                    className="form-control mb-3"
                                    rows="6"
                                    placeholder="Example:\n\nOverview: Learn the basics of arrays and how they store values.\n\nKey Concepts:\n- Index starts from 0\n- Arrays are fixed-size in many languages\n- Access time is fast\n\nExample:\nWrite a simple array example and explain it step by step.\n\nQuick Revision:\n- What is an array?\n- Why is indexing important?\n\nPractice Questions:\n- What is the difference between array and list?\n- Write one real-life use case of arrays."
                                    value={notes}
                                    onChange={(e) =>
                                        setNotes(
                                            e.target.value
                                        )
                                    }
                                ></textarea>

                                <div className="small text-muted mb-3">
                                    Tip: use headings like Overview, Key Concepts, Example, Quick Revision, and Practice Questions for better learning support.
                                </div>

                                {/* ADD LESSON */}

                                <button
                                    type="button"
                                    className="btn btn-success btn-lg w-100"
                                    onClick={addLesson}
                                    disabled={
                                        saving ||
                                        modules.length === 0
                                    }
                                >
                                    {saving
                                        ? "⏳ Saving..."
                                        : "🎥 Add Lesson"
                                    }
                                </button>

                            </div>
                        </div>

                    </div>

                    {/* =================================================
                        RIGHT SIDE
                    ================================================= */}

                    <div className="col-lg-7">

                        <div
                            className="card border-0 shadow-sm"
                            style={{
                                borderRadius: "18px"
                            }}
                        >
                            <div className="card-body p-4">

                                {/* HEADER */}

                                <div className="d-flex justify-content-between align-items-center mb-4">

                                    <div>
                                        <h3 className="fw-bold mb-1">
                                            📖 Course Content
                                        </h3>

                                        <p className="text-muted mb-0">
                                            Manage modules and lessons
                                        </p>
                                    </div>

                                    <span className="badge bg-primary rounded-pill px-3 py-2">
                                        {modules.length} Modules
                                    </span>

                                </div>

                                {/* ================= EMPTY ================= */}

                                {modules.length === 0 && (
                                    <div
                                        className="text-center py-5"
                                        style={{
                                            background: "#f8fafc",
                                            borderRadius: "14px"
                                        }}
                                    >
                                        <div
                                            style={{
                                                fontSize: "60px"
                                            }}
                                        >
                                            📚
                                        </div>

                                        <h5 className="fw-bold mt-3">
                                            No Modules Yet
                                        </h5>

                                        <p className="text-muted mb-0">
                                            Add a module from the left side.
                                        </p>
                                    </div>
                                )}

                                {/* ================= MODULE LIST ================= */}

                                {modules.map(
                                    (module, index) => (
                                        <div
                                            key={module._id}
                                            className="border rounded-4 mb-3 overflow-hidden"
                                            style={{
                                                background: "white"
                                            }}
                                        >

                                            {/* MODULE HEADER */}

                                            <div
                                                className="p-3"
                                                style={{
                                                    background:
                                                        "#eef2ff"
                                                }}
                                            >

                                                <div className="d-flex justify-content-between align-items-center">

                                                    <div>

                                                        <span className="badge bg-primary me-2">
                                                            Module{" "}
                                                            {index + 1}
                                                        </span>

                                                        <strong>
                                                            {module.title}
                                                        </strong>

                                                    </div>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            deleteModule(
                                                                module._id
                                                            )
                                                        }
                                                        disabled={saving}
                                                        title="Delete Module"
                                                    >
                                                        🗑️
                                                    </button>

                                                </div>

                                            </div>

                                            {/* LESSONS */}

                                            <div className="p-3">

                                                {module.lessons &&
                                                module.lessons.length > 0 ? (

                                                    module.lessons.map(
                                                        (
                                                            lesson,
                                                            lessonIndex
                                                        ) => (

                                                            <div
                                                                key={
                                                                    lesson._id
                                                                }
                                                                className="d-flex justify-content-between align-items-center border-bottom py-3"
                                                            >

                                                                <div>

                                                                    <div className="fw-semibold">

                                                                        <span className="me-2">

                                                                            {lesson.type ===
                                                                            "Video"
                                                                                ? "🎥"
                                                                                : lesson.type ===
                                                                                  "Notes"
                                                                                ? "📄"
                                                                                : lesson.type ===
                                                                                  "PDF"
                                                                                ? "📕"
                                                                                : lesson.type ===
                                                                                  "Quiz"
                                                                                ? "📝"
                                                                                : "💻"}

                                                                        </span>

                                                                        {lessonIndex +
                                                                            1}
                                                                        .{" "}

                                                                        {lesson.title}

                                                                    </div>

                                                                    <small className="text-muted ms-4 d-block">

                                                                        {lesson.type}

                                                                        {lesson.duration
                                                                            ? ` • ${lesson.duration}`
                                                                            : ""}

                                                                        {lesson.pdfUrl
                                                                            ? " • PDF attached"
                                                                            : ""}

                                                                    </small>

                                                                    {lesson.notes && (
                                                                        <small className="text-muted ms-4 d-block mt-1">
                                                                            Notes available
                                                                        </small>
                                                                    )}

                                                                </div>

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-outline-danger"
                                                                    onClick={() =>
                                                                        deleteLesson(
                                                                            module._id,
                                                                            lesson._id
                                                                        )
                                                                    }
                                                                    disabled={saving}
                                                                    title="Delete Lesson"
                                                                >
                                                                    🗑️
                                                                </button>

                                                            </div>

                                                        )
                                                    )

                                                ) : (

                                                    <p className="text-muted mb-0">
                                                        No lessons added yet.
                                                    </p>

                                                )}

                                            </div>

                                        </div>
                                    )
                                )}

                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ManageCourseContent;