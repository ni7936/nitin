import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Courses.css";

function Courses() {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);

    // ================= FETCH COURSES =================

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await API.get("/courses");
            setCourses(response.data.courses || []);
        } catch (error) {
            console.log("Courses Error:", error);
        } finally {
            setLoading(false);
        }
    };

    // ================= COURSE DESIGN =================

    const getCourseDesign = (course) => {
        const text = (
            (course.title || "") +
            " " +
            (course.category || "")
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
                    "linear-gradient(135deg, #4f46e5, #7c3aed)"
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
                    "linear-gradient(135deg, #991b1b, #ef4444)"
            };
        }

        // Python
        if (text.includes("python")) {
            return {
                icon: "🐍",
                name: "Python",
                background:
                    "linear-gradient(135deg, #0369a1, #eab308)"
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

    // ================= CATEGORIES =================

    const categories = [
        "All",
        ...new Set(
            courses
                .map((course) => course.category)
                .filter(Boolean)
        )
    ];

    // ================= FILTER =================

    const filteredCourses = courses.filter((course) => {
        const searchText = search.toLowerCase();

        const title =
            (course.title || "").toLowerCase();

        const description =
            (course.description || "").toLowerCase();

        const courseCategory =
            (course.category || "").toLowerCase();

        const searchMatch =
            title.includes(searchText) ||
            description.includes(searchText) ||
            courseCategory.includes(searchText);

        const categoryMatch =
            category === "All" ||
            course.category === category;

        return searchMatch && categoryMatch;
    });

    // ================= LOADING =================

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary"></div>

                <p className="mt-3">
                    Loading courses...
                </p>
            </div>
        );
    }

    // ================= PAGE =================

    return (
        <div className="course-page min-vh-100">
            <section className="course-hero">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-lg-7">
                            <span className="course-eyebrow">SkillForge Academy</span>
                            <h1>Choose a course that moves your career forward.</h1>
                            <p>
                                Learn practical, job-focused skills through guided lessons, structured modules, and hands-on content built for students who want real progress.
                            </p>

                            <div className="course-hero-actions">
                                <a href="#catalog" className="btn btn-primary btn-lg">Browse Courses</a>
                                <Link to="/register" className="btn btn-light btn-lg">Join Now</Link>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="course-hero-panel">
                                <div className="panel-topline">Learning path</div>
                                <div className="panel-course-title">Career-ready learning</div>
                                <div className="panel-meta">Free courses • practical modules • guided study</div>
                                <div className="panel-progress">
                                    <div className="progress-fill" style={{ width: "88%" }}></div>
                                </div>
                                <div className="panel-cta">
                                    <span>Free Access</span>
                                    <Link to="/courses">Explore</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container py-5" id="catalog">
                <div className="row g-3 mb-5 filter-bar">
                    <div className="col-md-8">
                        <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Search by course name, skill, or topic"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select form-select-lg"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="catalog-summary mb-4">
                    <div>
                        <small>OUR COURSES</small>
                        <h2>Explore learning tracks</h2>
                    </div>
                    <span className="course-count">{filteredCourses.length} courses</span>
                </div>

                <div className="row g-4">
                    {filteredCourses.length > 0 ? (
                        filteredCourses.map((course) => {
                            const design = getCourseDesign(course);
                            const moduleCount = Array.isArray(course.modules) ? course.modules.length : 0;

                            return (
                                <div className="col-md-6 col-lg-4" key={course._id}>
                                    <div
                                        className="course-list-card h-100"
                                        onClick={() => navigate(`/course/${course._id}`)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault();
                                                navigate(`/course/${course._id}`);
                                            }
                                        }}
                                        role="button"
                                        tabIndex={0}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <div className="course-card-visual" style={{ background: design.background }}>
                                            {course.thumbnail ? (
                                                <img src={course.thumbnail} alt={course.title} className="course-card-image" />
                                            ) : (
                                                <>
                                                    <div className="course-card-icon">{design.icon}</div>
                                                    <span>{design.name}</span>
                                                </>
                                            )}
                                        </div>

                                        <div className="course-card-content d-flex flex-column h-100">
                                            <div className="course-card-topline">
                                                <span className="course-tag">{course.category}</span>
                                                <span className="course-level">Beginner Friendly</span>
                                            </div>

                                            <h4>{course.title}</h4>
                                            <p>{course.description}</p>

                                            <div className="course-card-meta">
                                                <span>👨‍🏫 {course.instructor || "AI Learn"}</span>
                                                <span>📚 {moduleCount} modules</span>
                                            </div>

                                            <div className="course-card-footer mt-auto">
                                                <div>
                                                    <small>Access</small>
                                                    <strong>Free</strong>
                                                </div>

                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        navigate(`/course/${course._id}`);
                                                    }}
                                                >
                                                    Open Course
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-12">
                            <div className="alert alert-info text-center py-4 rounded-4">
                                No courses found for this search.
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Courses;