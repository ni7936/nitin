import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import API from "../services/api";

import "./CourseLearning.css";

function CourseLearning() {
    const { id } = useParams();

    // ================= COURSE STATE =================

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    // ================= LESSON STATE =================

    const [selectedModule, setSelectedModule] = useState(0);
    const [selectedLesson, setSelectedLesson] = useState(0);

    const [completedLessons, setCompletedLessons] = useState([]);

    // ================= AI STATE =================

    const [question, setQuestion] = useState("");
    const [aiAnswer, setAiAnswer] = useState("");
    const [askingAI, setAskingAI] = useState(false);
    const [aiError, setAiError] = useState("");

    // ================= FETCH COURSE =================

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                setLoading(true);

                const response = await API.get(`/courses/${id}`);

                const courseData =
                    response.data.course || response.data;

                setCourse(courseData);
                setSelectedModule(0);
                setSelectedLesson(0);

            } catch (error) {
                console.log(
                    "Course Learning Error:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCourse();
        }
    }, [id]);

    // ================= MODULES =================

    const modules = course?.modules || [];

    const safeSelectedModule = Math.min(
        Math.max(selectedModule, 0),
        Math.max(modules.length - 1, 0)
    );

    const currentModule =
        modules[safeSelectedModule] || null;

    const lessons =
        currentModule?.lessons || [];

    const safeSelectedLesson = Math.min(
        Math.max(selectedLesson, 0),
        Math.max(lessons.length - 1, 0)
    );

    const currentLesson =
        lessons[safeSelectedLesson] || null;

    const lessonHighlights = currentLesson?.notes
        ? currentLesson.notes
              .split(/(?<=[.!?])\s+/)
              .map((item) => item.trim())
              .filter(Boolean)
              .slice(0, 3)
        : [
              "Review the concept carefully and understand the practical use case.",
              "Ask the AI tutor for a simple example or quick clarification.",
              "Mark the lesson complete after you feel confident with the topic."
          ];

    const renderNotes = (notesText) => {
        if (!notesText) {
            return (
                <div className="note-card note-card-empty">
                    <p>No notes available for this lesson yet. Continue with the chapter and ask the AI tutor for help.</p>
                </div>
            );
        }

        const knownLabels = [
            "Overview",
            "Key Concepts",
            "Important Points",
            "Example",
            "Quick Revision",
            "Practice Questions",
            "Summary",
            "Key Takeaways",
            "Remember"
        ];

        const lines = notesText
            .split(/\n/)
            .map((line) => line.trim())
            .filter(Boolean);

        if (lines.length === 0) {
            return (
                <div className="note-card note-card-empty">
                    <p>No notes available for this lesson yet.</p>
                </div>
            );
        }

        const structuredSections = [];
        let currentLabel = null;
        let currentItems = [];

        const flushSection = () => {
            if (!currentLabel && currentItems.length === 0) return;

            structuredSections.push({
                label: currentLabel || "Notes",
                items: currentItems
            });

            currentLabel = null;
            currentItems = [];
        };

        lines.forEach((line) => {
            const headingMatch = line.match(/^([A-Za-z ]+):\s*(.*)$/);

            if (headingMatch) {
                const candidate = headingMatch[1].trim();
                const content = headingMatch[2].trim();

                if (knownLabels.includes(candidate)) {
                    flushSection();
                    currentLabel = candidate;

                    if (content) {
                        currentItems.push(content);
                    }

                    return;
                }
            }

            if (currentLabel) {
                currentItems.push(line);
                return;
            }

            if (line.startsWith("-") || line.startsWith("*") || line.startsWith("•")) {
                const chunk = structuredSections[structuredSections.length - 1];

                if (chunk && chunk.label) {
                    chunk.items.push(line.replace(/^[-*•]\s*/, ""));
                    return;
                }
            }

            const lastChunk = structuredSections[structuredSections.length - 1];

            if (lastChunk && lastChunk.label) {
                lastChunk.items.push(line);
                return;
            }

            structuredSections.push({
                label: "Notes",
                items: [line]
            });
        });

        flushSection();

        if (structuredSections.length === 0) {
            return (
                <div className="note-card note-card-empty">
                    <p>No notes available for this lesson yet.</p>
                </div>
            );
        }

        return structuredSections.map((section, index) => {
            const cleanedItems = section.items
                .map((item) => item.replace(/^[-*•]\s*/, "").trim())
                .filter(Boolean);

            const hasBullets = cleanedItems.some((item) => /^(?:\d+\.|-|\*|•)/.test(item));

            return (
                <div className="note-card" key={`notes-card-${index}`}>
                    <div className="note-card-label">{section.label}</div>
                    {hasBullets ? (
                        <ul className="note-bullets">
                            {cleanedItems.map((item, itemIndex) => (
                                <li key={`point-${itemIndex}`}>{item.replace(/^(?:\d+\.|-|\*|•)\s*/, "")}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>{cleanedItems.join(" ")}</p>
                    )}
                </div>
            );
        });
    };

    useEffect(() => {
        if (modules.length === 0) {
            setSelectedModule(0);
            setSelectedLesson(0);
            return;
        }

        if (selectedModule !== safeSelectedModule) {
            setSelectedModule(safeSelectedModule);
        }

        if (selectedLesson !== safeSelectedLesson) {
            setSelectedLesson(safeSelectedLesson);
        }
    }, [modules.length, selectedModule, selectedLesson, safeSelectedModule, safeSelectedLesson]);

    // ================= SELECT MODULE =================

    const handleModuleSelect = (moduleIndex) => {
        if (moduleIndex < 0 || moduleIndex >= modules.length) return;

        setSelectedModule(moduleIndex);
        setSelectedLesson(0);

        setQuestion("");
        setAiAnswer("");
        setAiError("");
    };

    // ================= SELECT LESSON =================

    const handleLessonSelect = (lessonIndex) => {
        if (lessonIndex < 0 || lessonIndex >= lessons.length) return;

        setSelectedLesson(lessonIndex);

        setQuestion("");
        setAiAnswer("");
        setAiError("");
    };

    // ================= COMPLETE LESSON =================

    const markComplete = () => {
        if (!currentLesson) return;

        const lessonId =
            currentLesson?._id ||
            `${safeSelectedModule}-${safeSelectedLesson}`;

        if (!completedLessons.includes(lessonId)) {
            setCompletedLessons((prev) => [
                ...prev,
                lessonId
            ]);
        }
    };

    // ================= ALL LESSONS =================

    const allLessons = modules.flatMap(
        (module) => module.lessons || []
    );

    // ================= PROGRESS =================

    const progress =
        allLessons.length > 0
            ? Math.round(
                  (completedLessons.length /
                      allLessons.length) *
                      100
              )
            : 0;

    // ================= NEXT LESSON =================

    const goToNextLesson = () => {
        if (!currentModule) return;

        if (safeSelectedLesson < lessons.length - 1) {
            setSelectedLesson(safeSelectedLesson + 1);

            setQuestion("");
            setAiAnswer("");
            setAiError("");

            return;
        }

        if (safeSelectedModule < modules.length - 1) {
            setSelectedModule(safeSelectedModule + 1);
            setSelectedLesson(0);

            setQuestion("");
            setAiAnswer("");
            setAiError("");
        }
    };

    // ================= ASK AI =================

    const handleAskAI = async () => {
        const userQuestion =
            question.trim();

        if (!userQuestion) {
            setAiError(
                "Please write your question first."
            );
            return;
        }

        const token =
            localStorage.getItem("token");

        if (!token) {
            setAiError(
                "Please login first to use AI Tutor."
            );
            return;
        }

        if (!course) {
            setAiError(
                "Course information is not available."
            );
            return;
        }

        setAskingAI(true);
        setAiAnswer("");
        setAiError("");

        try {
            const response = await API.post(
                "/ai/ask",
                {
                    courseId: course._id,

                    moduleId:
                        currentModule?._id || null,

                    lessonId:
                        currentLesson?._id || null,

                    question: userQuestion
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            const answer =
                response.data?.answer;

            if (answer) {
                setAiAnswer(answer);
            } else {
                setAiAnswer(
                    "AI could not generate an answer."
                );
            }

        } catch (error) {
            console.log(
                "AI Chat Error:",
                error
            );

            if (
                error.response?.status === 401
            ) {
                setAiError(
                    "Your login session has expired. Please login again."
                );
            } else {
                setAiError(
                    error.response?.data?.message ||
                    "Unable to get AI response. Please try again."
                );
            }

        } finally {
            setAskingAI(false);
        }
    };

    // ================= ENTER KEY =================

    const handleQuestionKeyDown = (event) => {
        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {
            event.preventDefault();

            if (!askingAI) {
                handleAskAI();
            }
        }
    };

    // ================= LOADING =================

    if (loading) {
        return (
            <div className="container py-5 text-center">

                <div className="spinner-border text-primary"></div>

                <p className="mt-3">
                    Loading course...
                </p>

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
                    Unable to load this course.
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

    // ================= PAGE =================

    return (
        <div className="learning-page">

            {/* ================= HEADER ================= */}

            <div className="learning-header">

                <div className="learning-header-copy">

                    <span className="learning-badge">
                        📚 Course Learning
                    </span>

                    <h1>
                        {course.title}
                    </h1>

                    <p>
                        {course.description}
                    </p>

                    <div className="learning-meta-row">
                        <span>{course.category}</span>
                        <span>{modules.length} Modules</span>
                        <span>{allLessons.length} Lessons</span>
                    </div>

                </div>

                {/* ================= PROGRESS ================= */}

                <div className="progress-box">

                    <span>
                        Course Progress
                    </span>

                    <strong>
                        {progress}%
                    </strong>

                    <div className="progress-bar">

                        <div
                            className="progress-fill"
                            style={{
                                width:
                                    `${progress}%`
                            }}
                        />

                    </div>

                </div>

            </div>

            {/* ================= MAIN ================= */}

            <div className="learning-container">

                {/* ================= SIDEBAR ================= */}

                <aside className="lesson-sidebar">

                    <div className="sidebar-header">

                        <h3>
                            📚 Course Content
                        </h3>

                        <span>
                            {allLessons.length} Lessons
                        </span>

                    </div>

                    {/* ================= MODULES ================= */}

                    {modules.length === 0 ? (

                        <div className="p-4 text-center text-muted">
                            No modules available.
                        </div>

                    ) : (

                        modules.map(
                            (module, moduleIndex) => (

                                <div
                                    className="module-block"
                                    key={
                                        module._id ||
                                        moduleIndex
                                    }
                                >

                                    <button
                                        type="button"
                                        className={
                                            `module-title ${
                                                safeSelectedModule ===
                                                moduleIndex
                                                    ? "module-active"
                                                    : ""
                                            }`
                                        }
                                        onClick={() =>
                                            handleModuleSelect(
                                                moduleIndex
                                            )
                                        }
                                    >

                                        <span>
                                            📖
                                        </span>

                                        <strong>
                                            {module.title}
                                        </strong>

                                        <small>
                                            {
                                                (
                                                    module.lessons ||
                                                    []
                                                ).length
                                            } Lessons
                                        </small>

                                    </button>

                                    {/* ================= LESSONS ================= */}

                                    {safeSelectedModule ===
                                        moduleIndex &&
                                        (
                                            module.lessons ||
                                            []
                                        ).map(
                                            (
                                                lesson,
                                                lessonIndex
                                            ) => {

                                                const lessonId =
                                                    lesson._id ||
                                                    `${moduleIndex}-${lessonIndex}`;

                                                const isCompleted =
                                                    completedLessons.includes(
                                                        lessonId
                                                    );

                                                const isActive =
                                                    safeSelectedLesson ===
                                                    lessonIndex;

                                                return (

                                                    <button
                                                        type="button"
                                                        key={
                                                            lessonId
                                                        }
                                                        className={
                                                            `lesson ${
                                                                isActive
                                                                    ? "active"
                                                                    : ""
                                                            }`
                                                        }
                                                        onClick={() =>
                                                            handleLessonSelect(
                                                                lessonIndex
                                                            )
                                                        }
                                                    >

                                                        <span className="lesson-icon">

                                                            {isCompleted
                                                                ? "✅"
                                                                : lesson.type ===
                                                                  "Video"
                                                                ? "🎥"
                                                                : lesson.type ===
                                                                  "Notes"
                                                                ? "📄"
                                                                : lesson.type ===
                                                                  "Quiz"
                                                                ? "📝"
                                                                : "💻"}

                                                        </span>

                                                        <div>

                                                            <strong>
                                                                {
                                                                    lesson.title
                                                                }
                                                            </strong>

                                                            <small>
                                                                {
                                                                    lesson.type
                                                                }

                                                                {lesson.duration &&
                                                                    ` • ${lesson.duration}`}
                                                            </small>

                                                        </div>

                                                    </button>

                                                );
                                            }
                                        )}

                                </div>

                            )
                        )

                    )}

                </aside>

                {/* ================= CONTENT ================= */}

                <main className="lesson-content">

                    {/* ================= LESSON AREA ================= */}

                    {currentLesson ? (

                        <>

                            <div className="lesson-topbar">
                                <div className="lesson-crumbs">
                                    <span>Course</span>
                                    <span className="crumb-divider">›</span>
                                    <span>{course.title}</span>
                                    <span className="crumb-divider">›</span>
                                    <span>{currentModule?.title || "Lesson"}</span>
                                </div>

                                <div className="lesson-tag">
                                    {currentLesson.type || "Lesson"}
                                </div>
                            </div>

                            {/* ================= LESSON CONTENT ================= */}

                            <div className="video-container">

                                {/* VIDEO */}

                                {currentLesson.type ===
                                    "Video" && (

                                    <div className="video-placeholder">

                                        <span>
                                            🎓
                                        </span>

                                        <h2>
                                            {currentLesson.title}
                                        </h2>

                                        <p>
                                            Interactive Video Lesson
                                        </p>

                                        <div className="lesson-message">
                                            📚 Study the lesson
                                            content and use
                                            the AI Tutor below
                                            to clear your doubts.
                                        </div>

                                    </div>

                                )}

                                {/* NOTES */}

                                {currentLesson.type ===
                                    "Notes" && (

                                    <div className="notes-content">

                                        <div className="content-big-icon">
                                            📄
                                        </div>

                                        <h2>
                                            {currentLesson.title}
                                        </h2>

                                        <div className="notes-text">
                                            {renderNotes(currentLesson.notes)}
                                        </div>

                                    </div>

                                )}

                                {/* QUIZ */}

                                {currentLesson.type ===
                                    "Quiz" && (

                                    <div className="video-placeholder">

                                        <span>
                                            📝
                                        </span>

                                        <h2>
                                            {currentLesson.title}
                                        </h2>

                                        <p>
                                            Practice Quiz
                                        </p>

                                        <div className="lesson-message">
                                            Quiz content will
                                            be available here.
                                        </div>

                                    </div>

                                )}

                                {/* PROJECT */}

                                {currentLesson.type ===
                                    "Project" && (

                                    <div className="video-placeholder">

                                        <span>
                                            💻
                                        </span>

                                        <h2>
                                            {currentLesson.title}
                                        </h2>

                                        <p>
                                            Practical Project
                                        </p>

                                        <div className="lesson-message">
                                            Project instructions
                                            will be available
                                            here.
                                        </div>

                                    </div>

                                )}

                            </div>

                            {/* ================= LESSON INFO ================= */}

                            <div className="lesson-info">

                                <span className="content-type">

                                    {
                                        (
                                            currentLesson.type ||
                                            "LESSON"
                                        ).toUpperCase()
                                    }

                                </span>

                                <h2>
                                    {currentLesson.title}
                                </h2>

                                <p>
                                    {currentLesson.notes ||
                                        "Study this lesson carefully and use the AI Tutor below to clear your doubts."}
                                </p>

                                <div className="lesson-focus-grid">
                                    <div className="focus-card">
                                        <span>Module</span>
                                        <strong>{currentModule?.title || "Learning Path"}</strong>
                                    </div>
                                    <div className="focus-card">
                                        <span>Lesson Type</span>
                                        <strong>{currentLesson.type || "Lesson"}</strong>
                                    </div>
                                    <div className="focus-card">
                                        <span>Key Goal</span>
                                        <strong>{lessonHighlights[0] || "Learn the concept clearly"}</strong>
                                    </div>
                                </div>

                                {currentLesson.notes && (
                                    <div className="notes-breakdown">
                                        {lessonHighlights.map((point, index) => (
                                            <div className="check-point" key={`${currentLesson.title}-${index}`}>
                                                <span>{String(index + 1).padStart(2, "0")}</span>
                                                <p>{point}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* ================= ACTIONS ================= */}

                                <div className="lesson-actions">

                                    <button
                                        type="button"
                                        className="complete-btn"
                                        onClick={
                                            markComplete
                                        }
                                        disabled={
                                            completedLessons.includes(
                                                currentLesson._id ||
                                                `${safeSelectedModule}-${safeSelectedLesson}`
                                            )
                                        }
                                    >

                                        {completedLessons.includes(
                                            currentLesson._id ||
                                            `${safeSelectedModule}-${safeSelectedLesson}`
                                        )
                                            ? "✓ Lesson Completed"
                                            : "✓ Mark Lesson Complete"}

                                    </button>

                                    {(safeSelectedLesson <
                                        lessons.length - 1 ||
                                        safeSelectedModule <
                                            modules.length - 1) && (

                                        <button
                                            type="button"
                                            className="back-btn"
                                            onClick={
                                                goToNextLesson
                                            }
                                        >
                                            Next Lesson →
                                        </button>

                                    )}


                                </div>

                            </div>

                        </>

                    ) : (

                        <div className="empty-course">

                            <div className="empty-icon">
                                📖
                            </div>

                            <h2>
                                No Lesson Selected
                            </h2>

                            <p>
                                You can still ask your
                                doubts to AI Tutor below.
                            </p>

                        </div>

                    )}

                    {/* ================================================= */}
                    {/*                  AI DOUBT ASSISTANT               */}
                    {/* ================================================= */}

                    <div className="ai-tutor-card">

                        {/* AI HEADER */}

                        <div className="ai-tutor-header">

                            <div className="ai-tutor-icon">
                                🤖
                            </div>

                            <div>

                                <h2>
                                    AI Doubt Assistant
                                </h2>

                                <p>
                                    Ask anything about this course
                                </p>

                            </div>

                        </div>

                        {/* AI QUESTION */}

                        <textarea
                            value={question}
                            onChange={(event) =>
                                setQuestion(
                                    event.target.value
                                )
                            }
                            onKeyDown={
                                handleQuestionKeyDown
                            }
                            placeholder="Ask your doubt here... Example: Node.js kya hai? Explain in simple Hindi."
                            rows="4"
                            disabled={askingAI}
                        />

                        {/* ERROR */}

                        {aiError && (

                            <div className="ai-error">
                                ⚠️ {aiError}
                            </div>

                        )}

                        {/* ASK BUTTON */}

                        <button
                            type="button"
                            className="ask-ai-btn"
                            onClick={
                                handleAskAI
                            }
                            disabled={
                                askingAI ||
                                !question.trim()
                            }
                        >

                            {askingAI ? (

                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>

                                    AI is thinking...
                                </>

                            ) : (

                                <>
                                    🤖 Ask AI
                                </>

                            )}

                        </button>

                        {/* AI ANSWER */}

                        {aiAnswer && (

                            <div className="ai-answer">

                                <div className="ai-answer-title">
                                    🤖 AI Learn Tutor
                                </div>

                                <div className="ai-answer-text">
                                    {aiAnswer}
                                </div>

                            </div>

                        )}

                    </div>

                </main>

            </div>

        </div>
    );
}

export default CourseLearning;