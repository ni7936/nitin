import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./StudentDashboard.css";

// Helper to determine aesthetic theme per course category/title
const getCourseTheme = (category = "", title = "") => {
    const text = `${category} ${title}`.toLowerCase();

    if (text.includes("python")) {
        return {
            icon: "🐍",
            bg: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
            badgeBg: "rgba(56, 189, 248, 0.2)",
            badgeColor: "#38bdf8",
            progressColor: "linear-gradient(90deg, #38bdf8, #0284c7)"
        };
    }
    if (text.includes("react") || text.includes("frontend") || text.includes("next")) {
        return {
            icon: "⚛️",
            bg: "linear-gradient(135deg, #083344 0%, #0891b2 100%)",
            badgeBg: "rgba(34, 211, 238, 0.2)",
            badgeColor: "#22d3ee",
            progressColor: "linear-gradient(90deg, #22d3ee, #06b6d4)"
        };
    }
    if (text.includes("javascript") || text.includes("js")) {
        return {
            icon: "⚡",
            bg: "linear-gradient(135deg, #422006 0%, #ca8a04 100%)",
            badgeBg: "rgba(253, 224, 71, 0.2)",
            badgeColor: "#fde047",
            progressColor: "linear-gradient(90deg, #fde047, #eab308)"
        };
    }
    if (text.includes("node") || text.includes("backend") || text.includes("express")) {
        return {
            icon: "🟩",
            bg: "linear-gradient(135deg, #052e16 0%, #16a34a 100%)",
            badgeBg: "rgba(74, 222, 128, 0.2)",
            badgeColor: "#4ade80",
            progressColor: "linear-gradient(90deg, #4ade80, #16a34a)"
        };
    }
    if (text.includes("ai") || text.includes("machine") || text.includes("data") || text.includes("intelligence")) {
        return {
            icon: "🤖",
            bg: "linear-gradient(135deg, #3b0764 0%, #9333ea 100%)",
            badgeBg: "rgba(192, 132, 252, 0.2)",
            badgeColor: "#c084fc",
            progressColor: "linear-gradient(90deg, #c084fc, #9333ea)"
        };
    }
    if (text.includes("database") || text.includes("mongo") || text.includes("sql")) {
        return {
            icon: "🗄️",
            bg: "linear-gradient(135deg, #064e3b 0%, #059669 100%)",
            badgeBg: "rgba(52, 211, 153, 0.2)",
            badgeColor: "#34d399",
            progressColor: "linear-gradient(90deg, #34d399, #059669)"
        };
    }
    if (text.includes("security") || text.includes("cyber") || text.includes("cloud")) {
        return {
            icon: "🛡️",
            bg: "linear-gradient(135deg, #450a0a 0%, #dc2626 100%)",
            badgeBg: "rgba(248, 113, 113, 0.2)",
            badgeColor: "#f87171",
            progressColor: "linear-gradient(90deg, #f87171, #dc2626)"
        };
    }

    // Default Theme
    return {
        icon: "🎓",
        bg: "linear-gradient(135deg, #1e293b 0%, #2563eb 100%)",
        badgeBg: "rgba(147, 197, 253, 0.2)",
        badgeColor: "#93c5fd",
        progressColor: "linear-gradient(90deg, #60a5fa, #2563eb)"
    };
};

function StudentDashboard() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [studentName, setStudentName] = useState("Learner");

    // Filter and Search states
    const [activeTab, setActiveTab] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        // Load logged in user details
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            try {
                const parsed = JSON.parse(savedUser);
                if (parsed.name) {
                    setStudentName(parsed.name);
                }
            } catch (err) {
                console.error("Error parsing user from localStorage", err);
            }
        }

        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setError("Please login first");
            setLoading(false);
            return;
        }

        try {
            const response = await API.get("/enrollment/my-courses", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setCourses(response.data.courses || []);
        } catch (err) {
            console.log(err);
            setError(
                err.response?.data?.message || "Unable to load your enrolled courses"
            );
        } finally {
            setLoading(false);
        }
    };

    // Calculate dynamic stats
    const totalEnrolled = courses.length;
    const completedCourses = useMemo(
        () => courses.filter((e) => (e.progress || 0) === 100 || e.completed),
        [courses]
    );
    const inProgressCourses = useMemo(
        () => courses.filter((e) => (e.progress || 0) > 0 && (e.progress || 0) < 100),
        [courses]
    );
    const notStartedCourses = useMemo(
        () => courses.filter((e) => (e.progress || 0) === 0),
        [courses]
    );

    const averageProgress = useMemo(() => {
        if (courses.length === 0) return 0;
        const totalSum = courses.reduce((acc, curr) => acc + (curr.progress || 0), 0);
        return Math.round(totalSum / courses.length);
    }, [courses]);

    // Active spotlight course (prioritize in-progress, otherwise first enrolled)
    const spotlightEnrollment = useMemo(() => {
        if (courses.length === 0) return null;
        return inProgressCourses[0] || courses[0];
    }, [courses, inProgressCourses]);

    // Filter and search courses
    const filteredCourses = useMemo(() => {
        return courses.filter((enrollment) => {
            const course = enrollment.course;
            if (!course) return false;

            const progress = enrollment.progress || 0;

            // Tab filtering
            if (activeTab === "in-progress" && (progress === 0 || progress === 100)) return false;
            if (activeTab === "completed" && progress < 100 && !enrollment.completed) return false;
            if (activeTab === "not-started" && progress > 0) return false;

            // Search filtering
            if (searchTerm.trim() !== "") {
                const term = searchTerm.toLowerCase();
                const titleMatch = course.title?.toLowerCase().includes(term);
                const catMatch = course.category?.toLowerCase().includes(term);
                const instMatch = course.instructor?.toLowerCase().includes(term);
                return titleMatch || catMatch || instMatch;
            }

            return true;
        });
    }, [courses, activeTab, searchTerm]);

    if (loading) {
        return (
            <div className="student-dashboard-wrapper d-flex align-items-center justify-content-center">
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }}></div>
                    <h5 className="mt-3 fw-bold text-secondary">Loading your customized workspace...</h5>
                </div>
            </div>
        );
    }

    return (
        <div className="student-dashboard-wrapper py-4">
            <div className="container">

                {/* ================= HERO HEADER ================= */}
                <div className="student-hero-banner">
                    <div className="row align-items-center">
                        <div className="col-lg-8">
                            <div className="student-badge-pill mb-3">
                                <span>🎓</span>
                                <span>Personalized Student Dashboard</span>
                            </div>
                            <h1 className="display-6 fw-bold mb-2">
                                Welcome back, {studentName}! 🚀
                            </h1>
                            <p className="lead mb-0 text-white-50" style={{ fontSize: "1.05rem" }}>
                                {totalEnrolled > 0
                                    ? `You are currently enrolled in ${totalEnrolled} course${totalEnrolled > 1 ? "s" : ""}. Keep advancing your skills!`
                                    : "Explore our curated catalog and start mastering new technologies today."}
                            </p>
                        </div>
                        <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
                            <Link to="/courses" className="btn btn-light btn-lg fw-bold px-4 py-3 rounded-pill shadow-sm">
                                🔍 Explore More Courses
                            </Link>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="alert alert-danger shadow-sm mb-4">
                        <strong>Notice:</strong> {error}
                    </div>
                )}

                {/* ================= DYNAMIC METRIC CARDS ================= */}
                <div className="row g-3 mb-4">
                    <div className="col-sm-6 col-lg-3">
                        <div className="stat-box">
                            <div className="stat-icon-wrapper stat-icon-blue">📚</div>
                            <div className="stat-content">
                                <h6>Enrolled Courses</h6>
                                <h2>{totalEnrolled}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-sm-6 col-lg-3">
                        <div className="stat-box">
                            <div className="stat-icon-wrapper stat-icon-amber">⚡</div>
                            <div className="stat-content">
                                <h6>In Progress</h6>
                                <h2>{inProgressCourses.length}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-sm-6 col-lg-3">
                        <div className="stat-box">
                            <div className="stat-icon-wrapper stat-icon-green">🏆</div>
                            <div className="stat-content">
                                <h6>Completed</h6>
                                <h2>{completedCourses.length}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-sm-6 col-lg-3">
                        <div className="stat-box">
                            <div className="stat-icon-wrapper stat-icon-purple">📊</div>
                            <div className="stat-content">
                                <h6>Avg Mastery</h6>
                                <h2>{averageProgress}%</h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= SPOTLIGHT / RESUME LEARNING BANNER ================= */}
                {spotlightEnrollment && spotlightEnrollment.course && (
                    (() => {
                        const spotCourse = spotlightEnrollment.course;
                        const spotTheme = getCourseTheme(spotCourse.category, spotCourse.title);
                        const spotProgress = spotlightEnrollment.progress || 0;

                        return (
                            <div className="spotlight-card mb-4">
                                <div className="row align-items-center">
                                    <div className="col-lg-8">
                                        <span className="spotlight-tag">
                                            {spotProgress > 0 ? "⚡ Resume Learning" : "🚀 Up Next"}
                                        </span>
                                        <div className="d-flex align-items-center gap-2 mb-2">
                                            <span style={{ fontSize: "1.8rem" }}>{spotTheme.icon}</span>
                                            <h3 className="fw-bold mb-0 text-white">
                                                {spotCourse.title}
                                            </h3>
                                        </div>
                                        <p className="text-white-50 mb-3" style={{ maxWidth: "650px", fontSize: "0.95rem" }}>
                                            {spotCourse.description}
                                        </p>
                                        <div className="d-flex flex-wrap gap-4 text-white-50 small mb-3">
                                            <div>👨‍🏫 Instructor: <strong className="text-white">{spotCourse.instructor}</strong></div>
                                            <div>🏷️ Category: <strong className="text-white">{spotCourse.category}</strong></div>
                                            <div>📂 Modules: <strong className="text-white">{spotCourse.modules?.length || 0}</strong></div>
                                        </div>
                                        <div className="d-flex align-items-center gap-3" style={{ maxWidth: "450px" }}>
                                            <div className="progress-track-wrapper flex-grow-1" style={{ height: "10px", background: "rgba(255,255,255,0.15)" }}>
                                                <div
                                                    className="progress-track-fill"
                                                    style={{
                                                        width: `${spotProgress}%`,
                                                        background: spotTheme.progressColor
                                                    }}
                                                ></div>
                                            </div>
                                            <span className="fw-bold text-white small">{spotProgress}%</span>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
                                        <Link
                                            to={`/course/${spotCourse._id}/learn`}
                                            className="btn btn-primary btn-lg fw-bold px-4 py-3 rounded-pill shadow"
                                            style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", border: "none" }}
                                        >
                                            {spotProgress > 0 ? "▶ Continue Learning" : "🚀 Start Course"}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })()
                )}

                {/* ================= FILTER TABS & SEARCH BAR ================= */}
                <div className="filter-container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                    <div className="d-flex flex-wrap gap-2">
                        <button
                            className={`filter-tab-btn ${activeTab === "all" ? "active" : ""}`}
                            onClick={() => setActiveTab("all")}
                        >
                            All Courses ({totalEnrolled})
                        </button>
                        <button
                            className={`filter-tab-btn ${activeTab === "in-progress" ? "active" : ""}`}
                            onClick={() => setActiveTab("in-progress")}
                        >
                            In Progress ({inProgressCourses.length})
                        </button>
                        <button
                            className={`filter-tab-btn ${activeTab === "completed" ? "active" : ""}`}
                            onClick={() => setActiveTab("completed")}
                        >
                            Completed ({completedCourses.length})
                        </button>
                        <button
                            className={`filter-tab-btn ${activeTab === "not-started" ? "active" : ""}`}
                            onClick={() => setActiveTab("not-started")}
                        >
                            Not Started ({notStartedCourses.length})
                        </button>
                    </div>

                    <div className="search-input-box" style={{ minWidth: "260px" }}>
                        <span className="search-icon-pos">🔍</span>
                        <input
                            type="text"
                            placeholder="Search your courses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* ================= ENROLLED COURSES GRID ================= */}
                {courses.length === 0 ? (
                    <div className="empty-dashboard-card">
                        <div className="empty-dashboard-icon">📚</div>
                        <h3 className="fw-bold text-dark mb-2">No courses enrolled yet</h3>
                        <p className="text-muted mb-4" style={{ maxWidth: "480px", margin: "0 auto 1.5rem" }}>
                            You have not enrolled in any course yet. Browse our library of free, AI-powered courses and enroll in 1 click!
                        </p>
                        <Link to="/courses" className="btn btn-primary btn-lg rounded-pill px-4 shadow">
                            🚀 Browse Available Courses
                        </Link>
                    </div>
                ) : filteredCourses.length === 0 ? (
                    <div className="text-center py-5 bg-white rounded-4 border p-4">
                        <div style={{ fontSize: "3rem" }}>🔍</div>
                        <h5 className="fw-bold text-dark mt-2">No courses match your filter</h5>
                        <p className="text-muted mb-3">Try selecting a different filter tab or clearing your search.</p>
                        <button
                            className="btn btn-outline-primary btn-sm rounded-pill"
                            onClick={() => {
                                setActiveTab("all");
                                setSearchTerm("");
                            }}
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="row g-4">
                        {filteredCourses.map((enrollment) => {
                            const course = enrollment.course;
                            if (!course) return null;

                            const theme = getCourseTheme(course.category, course.title);
                            const progress = enrollment.progress || 0;
                            const isCompleted = progress === 100 || enrollment.completed;
                            const isStarted = progress > 0 && !isCompleted;

                            // Calculate lesson counts
                            const totalLessons = course.modules?.reduce(
                                (acc, mod) => acc + (mod.lessons?.length || 0),
                                0
                            ) || 0;

                            return (
                                <div className="col-md-6 col-lg-4" key={enrollment._id}>
                                    <div className="enrolled-course-card">
                                        
                                        {/* Card Top Category Header */}
                                        <div
                                            className="course-card-header-visual"
                                            style={{ background: theme.bg }}
                                        >
                                            <span
                                                className="category-badge-pill"
                                                style={{
                                                    background: theme.badgeBg,
                                                    color: theme.badgeColor,
                                                    border: `1px solid ${theme.badgeColor}40`
                                                }}
                                            >
                                                {course.category || "Development"}
                                            </span>
                                            <span className="course-card-icon">{theme.icon}</span>
                                        </div>

                                        {/* Card Body */}
                                        <div className="course-card-body-content">
                                            <h5 className="course-card-title" title={course.title}>
                                                {course.title}
                                            </h5>
                                            <p className="course-card-desc">
                                                {course.description}
                                            </p>

                                            {/* Meta tags */}
                                            <div className="course-meta-tags">
                                                <div className="course-meta-item">
                                                    <span>📂</span>
                                                    <span>{course.modules?.length || 0} Modules</span>
                                                </div>
                                                <span>•</span>
                                                <div className="course-meta-item">
                                                    <span>📖</span>
                                                    <span>{totalLessons} Lessons</span>
                                                </div>
                                            </div>

                                            {/* Progress Status Bar */}
                                            <div className="mb-3">
                                                <div className="d-flex justify-content-between align-items-center mb-1">
                                                    <span className="small text-muted fw-bold">Progress</span>
                                                    {isCompleted ? (
                                                        <span className="status-badge-complete">Completed ✅</span>
                                                    ) : isStarted ? (
                                                        <span className="status-badge-progress">{progress}% In Progress</span>
                                                    ) : (
                                                        <span className="status-badge-new">Not Started 🚀</span>
                                                    )}
                                                </div>
                                                <div className="progress-track-wrapper">
                                                    <div
                                                        className="progress-track-fill"
                                                        style={{
                                                            width: `${progress}%`,
                                                            background: theme.progressColor
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="course-card-actions">
                                                <Link
                                                    to={`/course/${course._id}/learn`}
                                                    className="btn-learn-primary"
                                                >
                                                    <span>▶</span>
                                                    <span>{progress > 0 ? "Continue" : "Start Learning"}</span>
                                                </Link>
                                                <Link
                                                    to={`/courses/${course._id}`}
                                                    className="btn-details-secondary"
                                                    title="View Syllabus & Details"
                                                >
                                                    📋 Details
                                                </Link>
                                            </div>

                                        </div>

                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* ================= AI STUDY ASSISTANT BANNER ================= */}
                <div className="study-ai-helper-banner">
                    <div>
                        <span className="badge bg-white text-dark mb-2 px-3 py-2 fw-bold">🤖 AI Study Assistant</span>
                        <h4 className="fw-bold mb-1 text-white">Have questions about your enrolled courses?</h4>
                        <p className="text-white-50 mb-0 small">
                            Use our built-in 24/7 AI tutor on any lesson page for instant code explanations, quiz practice, and summaries.
                        </p>
                    </div>
                    {spotlightEnrollment && spotlightEnrollment.course && (
                        <Link
                            to={`/course/${spotlightEnrollment.course._id}/learn`}
                            className="btn btn-light fw-bold px-4 py-2 text-nowrap rounded-pill"
                        >
                            Ask AI Tutor 💡
                        </Link>
                    )}
                </div>

            </div>
        </div>
    );
}

export default StudentDashboard;