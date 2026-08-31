import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function CourseDetails() {
    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [checkingAccess, setCheckingAccess] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(true);

    // ================= FETCH COURSE =================

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                console.log("Course ID:", id);

                const response = await API.get(
                    `/courses/${id}`
                );

                console.log(
                    "Course API Response:",
                    response.data
                );

                const courseData =
                    response.data.course ||
                    response.data;

                setCourse(courseData);
                setIsEnrolled(true);
                setCheckingAccess(false);

            } catch (error) {
                console.log(
                    "Course Error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to load course"
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCourse();
        }
    }, [id]);

    // ================= COURSE DESIGN =================

    const getCourseDesign = () => {
        const text = (
            (course?.title || "") +
            " " +
            (course?.category || "")
        ).toLowerCase();

        // DSA
        if (
            text.includes("dsa") ||
            text.includes("data structure") ||
            text.includes("algorithm")
        ) {
            return {
                icon: "🧠",
                name: "DSA",
                background:
                    "linear-gradient(135deg, #111827, #4f46e5)"
            };
        }

        // C++
        if (
            text.includes("c++") ||
            text.includes("cpp")
        ) {
            return {
                icon: "💻",
                name: "C++",
                background:
                    "linear-gradient(135deg, #075985, #2563eb)"
            };
        }

        // JavaScript
        if (text.includes("javascript")) {
            return {
                icon: "🟨",
                name: "JavaScript",
                background:
                    "linear-gradient(135deg, #ca8a04, #facc15)"
            };
        }

        // Java
        if (
            text.includes("java") &&
            !text.includes("javascript")
        ) {
            return {
                icon: "☕",
                name: "Java",
                background:
                    "linear-gradient(135deg, #7f1d1d, #dc2626)"
            };
        }

        // Python
        if (text.includes("python")) {
            return {
                icon: "🐍",
                name: "Python",
                background:
                    "linear-gradient(135deg, #075985, #eab308)"
            };
        }

        // React
        if (text.includes("react")) {
            return {
                icon: "⚛️",
                name: "React.js",
                background:
                    "linear-gradient(135deg, #0e7490, #06b6d4)"
            };
        }

        // Node
        if (text.includes("node")) {
            return {
                icon: "🟢",
                name: "Node.js",
                background:
                    "linear-gradient(135deg, #166534, #22c55e)"
            };
        }

        // MERN
        if (text.includes("mern")) {
            return {
                icon: "🚀",
                name: "MERN Stack",
                background:
                    "linear-gradient(135deg, #312e81, #7c3aed)"
            };
        }

        // Default
        return {
            icon: "📚",
            name: "Programming",
            background:
                "linear-gradient(135deg, #1d4ed8, #6366f1)"
        };
    };

    // ================= ENROLL COURSE =================


    // ================= LOADING =================

    if (loading || checkingAccess) {
        return (
            <div className="container py-5 text-center">

                <div className="spinner-border text-primary">
                </div>

                <p className="mt-3">
                    Loading course...
                </p>

            </div>
        );
    }

    // ================= ERROR =================

    if (error && !course) {
        return (
            <div className="container py-5">

                <div className="alert alert-danger">
                    ❌ {error}
                </div>

                <Link
                    to="/courses"
                    className="btn btn-primary"
                >
                    ← Back to Courses
                </Link>

            </div>
        );
    }

    // ================= COURSE NOT FOUND =================

    if (!course) {
        return (
            <div className="container py-5 text-center">

                <h2>
                    Course Not Found
                </h2>

                <p className="text-muted">
                    Course ID: {id}
                </p>

                <Link
                    to="/courses"
                    className="btn btn-primary"
                >
                    ← Back to Courses
                </Link>

            </div>
        );
    }

    const design =
        getCourseDesign();

    const courseModules = Array.isArray(course?.modules)
        ? course.modules
        : [];

    const courseNotes = courseModules
        .flatMap((module) =>
            (module.lessons || []).map((lesson) => ({
                moduleTitle: module.title,
                lessonTitle: lesson.title,
                notes: lesson.notes || ""
            }))
        )
        .filter((item) => item.notes.trim().length > 0)
        .slice(0, 6);

    const totalLessons = courseModules.reduce(
        (sum, module) => sum + (Array.isArray(module.lessons) ? module.lessons.length : 0),
        0
    );

    const overviewPoints = [
        "Structured modules for step-by-step learning",
        "Beginner-friendly explanations and practical examples",
        "Study notes that help revise important concepts",
        "Career-focused skills for modern student growth"
    ];

    const parseStructuredNotes = (notesText) => {
        if (!notesText || !notesText.trim()) {
            return [];
        }

        const knownLabels = [
            "Overview",
            "Key Concepts",
            "Important Points",
            "Example",
            "Examples",
            "Quick Revision",
            "Practice Questions",
            "Summary",
            "Key Takeaways",
            "Remember",
            "What You Will Learn",
            "Why This Matters"
        ];

        const lines = notesText
            .split(/\n/)
            .map((line) => line.trim())
            .filter(Boolean);

        const sections = [];
        let currentSection = null;

        const flushSection = () => {
            if (!currentSection) return;
            const cleaned = currentSection.items
                .map((item) => item.replace(/^[-*•]\s*/, "").trim())
                .filter(Boolean);

            if (cleaned.length > 0) {
                sections.push({
                    label: currentSection.label,
                    items: cleaned
                });
            }

            currentSection = null;
        };

        lines.forEach((line) => {
            const match = line.match(/^([A-Za-z ]+):\s*(.*)$/);
            if (match) {
                const label = match[1].trim();
                const content = match[2].trim();

                if (knownLabels.includes(label)) {
                    flushSection();
                    currentSection = { label, items: content ? [content] : [] };
                    return;
                }
            }

            if (currentSection) {
                currentSection.items.push(line);
                return;
            }

            if (line.startsWith("-") || line.startsWith("*") || line.startsWith("•")) {
                if (!currentSection) {
                    currentSection = { label: "Notes", items: [line.replace(/^[-*•]\s*/, "")] };
                    return;
                }
            }

            if (sections.length > 0 && sections[sections.length - 1].label === "Notes") {
                sections[sections.length - 1].items.push(line);
                return;
            }

            sections.push({ label: "Notes", items: [line] });
        });

        flushSection();

        if (sections.length === 0) {
            return [{ label: "Notes", items: [notesText.trim()] }];
        }

        return sections;
    };

    const courseSkillCards = [
        {
            label: "Learning Outcome",
            value: `${course?.title || "This course"} helps students build practical understanding in ${course?.category || "core learning"}.`
        },
        {
            label: "Best For",
            value: "Beginners, career learners, and students who want structured progress."
        },
        {
            label: "Study Style",
            value: "Concept-first learning with examples, revision notes, and guided practice."
        }
    ];

    const courseLearningPath = [
        "Start with the basic concept and understand the why behind it.",
        "Study the examples and note the important patterns or rules.",
        "Revise the topic using quick notes and practice questions.",
        "Apply the concept in real-world exercises and projects."
    ];

    // ================= PAGE =================

    return (
        <div
            className="min-vh-100"
            style={{
                background: "#f8fafc"
            }}
        >

            <section
                style={{
                    background: design.background,
                    color: "white",
                    padding: "70px 20px",
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(120deg, rgba(15, 23, 42, 0.7), rgba(37, 99, 235, 0.12))",
                        pointerEvents: "none"
                    }}
                />

                <div className="container" style={{ position: "relative", zIndex: 1 }}>
                    <div className="row align-items-center gx-4">
                        <div className="col-lg-7">
                            <span className="badge bg-white text-dark mb-3 px-3 py-2" style={{ fontSize: "0.8rem", fontWeight: 700 }}>
                                {design.icon} {design.name}
                            </span>

                            <h1 className="fw-bold display-5 mb-3" style={{ lineHeight: 1.1 }}>
                                {course.title}
                            </h1>

                            <p className="lead mb-4" style={{ maxWidth: "740px", opacity: 0.95, lineHeight: 1.7 }}>
                                {course.description}
                            </p>

                            <div className="d-flex flex-wrap gap-3">
                                <span className="badge bg-white text-dark px-3 py-2">👨‍🏫 {course.instructor || "AI Learn"}</span>
                                <span className="badge bg-white text-dark px-3 py-2">📚 {course.category}</span>
                                <span className="badge bg-white text-dark px-3 py-2">🧩 {courseModules.length} Modules</span>
                                <span className="badge bg-white text-dark px-3 py-2">📖 {totalLessons} Lessons</span>
                            </div>
                        </div>

                        <div className="col-lg-5 mt-4 mt-lg-0">
                            <div
                                className="shadow-lg"
                                style={{
                                    background: "rgba(255,255,255,0.12)",
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    borderRadius: "24px",
                                    padding: "18px",
                                    backdropFilter: "blur(8px)"
                                }}
                            >
                                <div
                                    style={{
                                        overflow: "hidden",
                                        borderRadius: "20px",
                                        background: "rgba(255,255,255,0.12)",
                                        border: "1px solid rgba(255,255,255,0.18)"
                                    }}
                                >
                                    {course.thumbnail ? (
                                        <img
                                            src={course.thumbnail}
                                            alt={course.title}
                                            style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }}
                                        />
                                    ) : (
                                        <div className="d-flex align-items-center justify-content-center" style={{ height: "260px", fontSize: "120px" }}>
                                            {design.icon}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= MAIN ================= */}

            <div className="container py-5">

                <div className="row g-4">

                    {/* ================= LEFT ================= */}

                    <div className="col-lg-8">

                        {/* COURSE OVERVIEW */}

                        <div
                            className="card border-0 shadow-sm mb-4"
                            style={{
                                borderRadius: "20px",
                                background: "linear-gradient(180deg, #ffffff 0%, #f3f8ff 100%)"
                            }}
                        >

                            <div className="card-body p-4 p-lg-5">
                                <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
                                    <h3 className="fw-bold mb-0">Course Overview</h3>
                                    <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">Free Learning</span>
                                </div>

                                <p className="text-muted mb-4" style={{ lineHeight: "1.8" }}>
                                    {course.description}
                                </p>

                                <div className="row g-3">
                                    {overviewPoints.map((point) => (
                                        <div className="col-md-6" key={point}>
                                            <div className="d-flex align-items-start gap-2 p-3 bg-white rounded-4 border border-light-subtle h-100">
                                                <span style={{ fontSize: "1.1rem" }}>✅</span>
                                                <span className="text-dark fw-medium">{point}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* SYLLABUS OVERVIEW */}

                        {courseModules.length > 0 && (
                            <div
                                className="card border-0 shadow-sm mb-4"
                                style={{
                                    borderRadius: "20px",
                                    background: "linear-gradient(180deg, #f8fbff 0%, #ffffff 100%)"
                                }}
                            >
                                <div className="card-body p-4 p-lg-5">
                                    <h3 className="fw-bold mb-4">Course Syllabus</h3>

                                    <div className="row g-3">
                                        {courseModules.slice(0, 4).map((module, index) => (
                                            <div className="col-md-6" key={module._id || `${module.title}-${index}`}>
                                                <div className="p-3 bg-white border border-light-subtle rounded-4 h-100 shadow-sm">
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <span className="badge bg-primary-subtle text-primary rounded-pill">0{index + 1}</span>
                                                        <div className="fw-bold">{module.title}</div>
                                                    </div>
                                                    <div className="text-muted small">
                                                        {(module.lessons || []).slice(0, 3).map((lesson) => lesson.title).join(" • ")}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* COURSE CONTENT */}

                        {isEnrolled ? (
                            <div
                                className="card border-0 shadow-sm"
                                style={{
                                    borderRadius: "20px",
                                    background: "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)"
                                }}
                            >

                                <div className="card-body p-4 p-lg-5">

                                    <h3 className="fw-bold mb-4">
                                        Course Content
                                    </h3>

                                    {courseModules.length > 0 ? (
                                        courseModules.map((module, moduleIndex) => {
                                            const lessons = Array.isArray(module.lessons)
                                                ? module.lessons
                                                : [];

                                            return (
                                                <div
                                                    className="border rounded-4 p-3 mb-3 shadow-sm"
                                                    key={module._id || `${module.title}-${moduleIndex}`}
                                                    style={{ background: "#ffffff" }}
                                                >
                                                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                                                        <strong className="fs-6">📖 {module.title}</strong>
                                                        <span className="text-muted small">{lessons.length} Lessons</span>
                                                    </div>

                                                    {lessons.length > 0 && (
                                                        <div className="mt-3">
                                                            {lessons.slice(0, 4).map((lesson, lessonIndex) => (
                                                                <div
                                                                    className="d-flex justify-content-between align-items-center py-2 border-top"
                                                                    key={lesson._id || `${moduleIndex}-${lessonIndex}`}
                                                                >
                                                                    <span className="text-dark">{lesson.title}</span>
                                                                    <span className="badge bg-light text-dark border">
                                                                        {lesson.type || "Lesson"}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })
                                    ) : (
                                        <div className="alert alert-light border mb-0 rounded-4">
                                            No course content added yet.
                                        </div>
                                    )}

                                </div>

                            </div>
                        ) : (
                            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "16px" }}>
                                <div className="card-body p-4 p-lg-5 text-center">
                                    <div style={{ fontSize: "52px" }}>🎓</div>
                                    <h3 className="fw-bold mt-3 mb-2">Free course access</h3>
                                    <p className="text-muted mb-0">
                                        Students can study this course without any payment or checkout process.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* STUDY NOTES */}

                        <div
                            className="card border-0 shadow-sm mt-4"
                            style={{
                                borderRadius: "22px",
                                background: "linear-gradient(180deg, #f8fbff 0%, #ffffff 100%)"
                            }}
                        >

                            <div className="card-body p-4 p-lg-5">

                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                                    <div>
                                        <span className="d-block text-primary fw-bold small text-uppercase" style={{ letterSpacing: "0.12em" }}>
                                            Learning Material
                                        </span>
                                        <h3 className="fw-bold mb-0 mt-2">
                                            Study Notes
                                        </h3>
                                    </div>

                                    <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold">
                                        {courseNotes.length} topics
                                    </span>
                                </div>

                                <p className="text-muted mb-4" style={{ lineHeight: 1.8 }}>
                                    These notes help students revise the most important ideas, understand difficult topics in simple language, and prepare better for practical learning.
                                </p>

                                <div className="row g-3 mb-4">
                                    {courseSkillCards.map((card) => (
                                        <div className="col-md-4" key={card.label}>
                                            <div className="h-100 rounded-4 border border-light-subtle p-3 bg-white shadow-sm">
                                                <div className="small text-uppercase fw-bold text-primary mb-2" style={{ letterSpacing: "0.08em" }}>
                                                    {card.label}
                                                </div>
                                                <div className="text-secondary small" style={{ lineHeight: 1.7 }}>
                                                    {card.value}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mb-4 p-4 rounded-4 border border-primary-subtle bg-primary-subtle">
                                    <div className="fw-bold text-primary mb-3">Learning path</div>
                                    <div className="d-grid gap-2">
                                        {courseLearningPath.map((item, index) => (
                                            <div key={item} className="d-flex align-items-start gap-2 text-secondary">
                                                <span className="badge bg-white text-primary rounded-circle px-2 py-1" style={{ minWidth: "28px" }}>
                                                    {index + 1}
                                                </span>
                                                <span style={{ lineHeight: 1.7 }}>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {courseNotes.length > 0 ? (
                                    courseNotes.map((note, index) => {
                                        const structuredSections = parseStructuredNotes(note.notes);

                                        return (
                                            <div
                                                className="mb-4 p-4 border border-0 shadow-sm"
                                                key={`${note.moduleTitle}-${note.lessonTitle}-${index}`}
                                                style={{
                                                    borderRadius: "18px",
                                                    background: "linear-gradient(135deg, #ffffff 0%, #f3f8ff 100%)"
                                                }}
                                            >
                                                <div className="d-flex justify-content-between flex-wrap gap-2 align-items-start mb-3">
                                                    <div>
                                                        <div className="small text-primary fw-bold text-uppercase" style={{ letterSpacing: "0.08em" }}>
                                                            {note.moduleTitle}
                                                        </div>
                                                        <h5 className="fw-bold text-dark mb-0 mt-2">
                                                            {note.lessonTitle}
                                                        </h5>
                                                    </div>

                                                    <span className="badge bg-light text-dark border px-2 py-2 rounded-pill">
                                                        Lesson note
                                                    </span>
                                                </div>

                                                <div className="d-grid gap-3">
                                                    {structuredSections.map((section, sectionIndex) => (
                                                        <div key={`${note.lessonTitle}-${section.label}-${sectionIndex}`} className="rounded-4 border border-light-subtle bg-white p-3">
                                                            <div className="small fw-bold text-uppercase text-primary mb-2" style={{ letterSpacing: "0.08em" }}>
                                                                {section.label}
                                                            </div>

                                                            {section.items.length > 1 || section.label === "Notes" ? (
                                                                <ul className="mb-0 ps-3 text-secondary" style={{ lineHeight: 1.8 }}>
                                                                    {section.items.map((item, itemIndex) => (
                                                                        <li key={`${section.label}-${itemIndex}`}>{item}</li>
                                                                    ))}
                                                                </ul>
                                                            ) : (
                                                                <p className="mb-0 text-secondary" style={{ lineHeight: 1.8 }}>
                                                                    {section.items[0]}
                                                                </p>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="alert alert-light border mb-0 rounded-4">
                                        No notes available for this course yet.
                                    </div>
                                )}

                            </div>

                        </div>

                    </div>

                    {/* ================= RIGHT ================= */}

                    <div className="col-lg-4">

                        <div
                            className="card border-0 shadow-lg sticky-top"
                            style={{
                                top: "90px",
                                borderRadius: "22px",
                                background: "linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%)"
                            }}
                        >

                            <div className="card-body p-4">
                                <div className="text-center mb-4">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center"
                                        style={{
                                            width: "90px",
                                            height: "90px",
                                            borderRadius: "22px",
                                            background: design.background,
                                            color: "#fff",
                                            fontSize: "42px",
                                            boxShadow: "0 18px 30px rgba(37,99,235,0.25)"
                                        }}
                                    >
                                        {design.icon}
                                    </div>
                                </div>

                                <div className="text-center mb-3">
                                    <h2 className="fw-bold text-primary mb-1">Free</h2>
                                    <p className="text-muted mb-0">Access to this course</p>
                                </div>

                                {error && (
                                    <div className="alert alert-danger">
                                        ❌ {error}
                                    </div>
                                )}

                                <div className="alert alert-success text-center mb-3">
                                    <strong>✅ Student-friendly access</strong>
                                    <div className="small mt-1">No payment required to study this course.</div>
                                </div>

                                <div className="rounded-4 p-3 mb-3" style={{ background: "linear-gradient(135deg, #eef6ff, #f5f3ff)" }}>
                                    <div className="small text-uppercase fw-bold text-primary mb-2" style={{ letterSpacing: "0.08em" }}>
                                        Student Benefits
                                    </div>
                                    <div className="small text-secondary" style={{ lineHeight: 1.8 }}>
                                        Learn step by step, improve with examples, revise using notes, and build confidence through guided practice.
                                    </div>
                                </div>

                                <Link to={`/course/${id}/learn`} className="btn btn-success btn-lg w-100 rounded-pill">
                                    ▶️ Start Learning
                                </Link>

                                <Link
                                    to="/courses"
                                    className="btn btn-outline-secondary w-100 mt-3 rounded-pill"
                                >
                                    ← Back to Courses
                                </Link>

                                <hr className="my-4" />

                                <h6 className="fw-bold">This course includes:</h6>
                                <div className="mt-3">
                                    {[
                                        "🎥 Video Lessons",
                                        "📄 Study Notes",
                                        "📝 Practice Quiz",
                                        "💻 Practical Projects",
                                        "🏆 Certificate"
                                    ].map((item) => (
                                        <p className="mb-2 text-dark" key={item}>{item}</p>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default CourseDetails;