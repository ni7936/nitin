import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {

    // ================= STATES =================

    const [courses, setCourses] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "",
        price: "",
        instructor: ""
    });

    const [editingId, setEditingId] = useState(null);

    const [search, setSearch] = useState("");

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const [fetchLoading, setFetchLoading] = useState(true);


    // =====================================================
    // FETCH COURSES
    // =====================================================

    const fetchCourses = useCallback(async () => {

        try {

            setFetchLoading(true);
            setError("");

            const response = await API.get("/courses");

            setCourses(
                response.data.courses || []
            );

        } catch (error) {

            console.log(
                "Fetch Courses Error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to load courses"
            );

        } finally {

            setFetchLoading(false);

        }

    }, []);


    useEffect(() => {

        fetchCourses();

    }, [fetchCourses]);


    // =====================================================
    // FORM CHANGE
    // =====================================================

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // =====================================================
    // RESET FORM
    // =====================================================

    const resetForm = () => {

        setForm({
            title: "",
            description: "",
            category: "",
            price: "",
            instructor: ""
        });

        setEditingId(null);

    };


    // =====================================================
    // ADD / UPDATE COURSE
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {

            const token =
                localStorage.getItem("token");


            if (!token) {

                setError(
                    "Please login as admin first"
                );

                return;

            }


            const courseData = {

                title:
                    form.title.trim(),

                description:
                    form.description.trim(),

                category:
                    form.category,

                price:
                    Number(form.price) || 0,

                instructor:
                    form.instructor.trim() ||
                    "AI Learn"

            };


            // ================= UPDATE =================

            if (editingId) {

                const response =
                    await API.put(

                        `/courses/${editingId}`,

                        courseData,

                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }

                    );


                setMessage(
                    response.data.message ||
                    "Course updated successfully"
                );

            }


            // ================= CREATE =================

            else {

                const response =
                    await API.post(

                        "/courses",

                        courseData,

                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }

                    );


                setMessage(
                    response.data.message ||
                    "Course added successfully"
                );

            }


            resetForm();

            await fetchCourses();

        } catch (error) {

            console.log(
                "Course Operation Error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Course operation failed"
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // EDIT COURSE
    // =====================================================

    const handleEdit = (course) => {

        setEditingId(course._id);

        setForm({

            title:
                course.title || "",

            description:
                course.description || "",

            category:
                course.category || "",

            price:
                course.price || "",

            instructor:
                course.instructor || ""

        });

        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    // =====================================================
    // CANCEL EDIT
    // =====================================================

    const handleCancelEdit = () => {

        resetForm();

        setMessage("");
        setError("");

    };


    // =====================================================
    // DELETE COURSE
    // =====================================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this course?"
            );


        if (!confirmDelete) {
            return;
        }


        try {

            const token =
                localStorage.getItem("token");


            if (!token) {

                setError(
                    "Please login as admin first"
                );

                return;

            }


            setMessage("");
            setError("");


            await API.delete(

                `/courses/${id}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );


            setMessage(
                "Course deleted successfully"
            );


            await fetchCourses();

        } catch (error) {

            console.log(
                "Delete Course Error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to delete course"
            );

        }

    };


    // =====================================================
    // SEARCH
    // =====================================================

    const filteredCourses =
        courses.filter((course) => {

            const searchText =
                search.toLowerCase();

            return (

                course.title
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                course.category
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                course.instructor
                    ?.toLowerCase()
                    .includes(searchText)

            );

        });


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="admin-shell">


            {/* =====================================================
                HEADER
            ===================================================== */}

            <section className="admin-hero">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                        <div>
                            <div style={{ fontSize: "40px", marginBottom: "8px" }}>⚙️</div>
                            <h1 className="fw-bold mb-2">Admin Dashboard</h1>
                            <p className="mb-0 text-white-50">Manage courses and course content</p>
                        </div>

                        <div className="admin-hero-card">
                            <span className="badge bg-white text-primary px-4 py-3" style={{ fontSize: "15px" }}>
                                👨‍💼 Administrator
                            </span>
                        </div>
                    </div>
                </div>
            </section>


            {/* =====================================================
                MAIN
            ===================================================== */}

            <div className="container py-5">


                {/* ================= SUCCESS ================= */}

                {message && (

                    <div className="alert alert-success shadow-sm">

                        <strong>
                            ✅ Success:
                        </strong>

                        {" "}

                        {message}

                    </div>

                )}


                {/* ================= ERROR ================= */}

                {error && (

                    <div className="alert alert-danger shadow-sm">

                        <strong>
                            ❌ Error:
                        </strong>

                        {" "}

                        {error}

                    </div>

                )}

                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "22px", background: "linear-gradient(135deg, #eff6ff, #dbeafe)" }}>
                            <div className="card-body p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <div className="text-primary fw-bold" style={{ fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Courses</div>
                                    <h3 className="fw-bold mb-0 mt-2">{courses.length}</h3>
                                </div>
                                <div style={{ fontSize: "38px" }}>📚</div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "22px", background: "linear-gradient(135deg, #ecfdf5, #d1fae5)" }}>
                            <div className="card-body p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <div className="text-success fw-bold" style={{ fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Categories</div>
                                    <h3 className="fw-bold mb-0 mt-2">{new Set(courses.map((c) => c.category).filter(Boolean)).size}</h3>
                                </div>
                                <div style={{ fontSize: "38px" }}>🗂️</div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "22px", background: "linear-gradient(135deg, #f5f3ff, #e9d5ff)" }}>
                            <div className="card-body p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <div className="text-purple fw-bold" style={{ fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Revenue</div>
                                    <h3 className="fw-bold mb-0 mt-2">₹{courses.reduce((sum, c) => sum + (Number(c.price) || 0), 0)}</h3>
                                </div>
                                <div style={{ fontSize: "38px" }}>💰</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row g-4">


                    {/* =====================================================
                        LEFT - COURSE FORM
                    ===================================================== */}

                    <div className="col-lg-5">
                        <div
                            className="card border-0 shadow-sm"
                            style={{
                                borderRadius: "26px",
                                background: "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)",
                                border: "1px solid rgba(148,163,184,0.15)"
                            }}
                        >
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center mb-4">
                                    <div
                                        className="rounded-3 d-flex align-items-center justify-content-center me-3"
                                        style={{
                                            width: "55px",
                                            height: "55px",
                                            background: editingId ? "#fff3cd" : "#e7f1ff",
                                            fontSize: "27px"
                                        }}
                                    >
                                        {editingId ? "✏️" : "➕"}
                                    </div>

                                    <div>
                                        <h3 className="fw-bold mb-1">
                                            {editingId ? "Edit Course" : "Add New Course"}
                                        </h3>
                                        <small className="text-muted">
                                            {editingId ? "Update course details" : "Create a new learning course"}
                                        </small>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <label className="form-label fw-semibold">📚 Course Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        className="form-control form-control-lg mb-3"
                                        placeholder="Example: Complete DSA Course"
                                        value={form.title}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label className="form-label fw-semibold">📝 Description</label>
                                    <textarea
                                        name="description"
                                        className="form-control mb-3"
                                        rows="4"
                                        placeholder="Enter course description"
                                        value={form.description}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label className="form-label fw-semibold">🗂️ Category</label>
                                    <select
                                        name="category"
                                        className="form-select form-select-lg mb-3"
                                        value={form.category}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Programming">Programming</option>
                                        <option value="Data Structures">Data Structures</option>
                                        <option value="Web Development">Web Development</option>
                                        <option value="Backend Development">Backend Development</option>
                                        <option value="Full Stack Development">Full Stack Development</option>
                                        <option value="Database">Database</option>
                                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                                        <option value="Machine Learning">Machine Learning</option>
                                    </select>

                                    <label className="form-label fw-semibold">💰 Price</label>
                                    <div className="input-group mb-3">
                                        <span className="input-group-text">₹</span>
                                        <input
                                            type="number"
                                            name="price"
                                            className="form-control form-control-lg"
                                            placeholder="499"
                                            min="0"
                                            value={form.price}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <label className="form-label fw-semibold">👨‍🏫 Instructor</label>
                                    <input
                                        type="text"
                                        name="instructor"
                                        className="form-control form-control-lg mb-4"
                                        placeholder="AI Learn"
                                        value={form.instructor}
                                        onChange={handleChange}
                                    />

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg w-100"
                                        disabled={loading}
                                    >
                                        {loading ? "⏳ Saving..." : editingId ? "💾 Update Course" : "➕ Add Course"}
                                    </button>

                                    {editingId && (
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary btn-lg w-100 mt-2"
                                            onClick={handleCancelEdit}
                                        >
                                            ✖ Cancel Edit
                                        </button>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>


                    {/* =====================================================
                        RIGHT - COURSE LIST
                    ===================================================== */}

                    <div className="col-lg-7">

                        <div
                            className="card border-0 shadow-sm"
                            style={{
                                borderRadius: "26px",
                                background: "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)",
                                border: "1px solid rgba(148,163,184,0.15)"
                            }}
                        >

                            <div className="card-body p-4">


                                {/* ================= HEADER ================= */}

                                <div className="d-flex justify-content-between align-items-center mb-4">

                                    <div>

                                        <h3 className="fw-bold mb-1">
                                            📚 Course Library
                                        </h3>

                                        <p className="text-muted mb-0">
                                            Manage your courses and content
                                        </p>

                                    </div>


                                    <span
                                        className="badge bg-primary rounded-pill px-3 py-2"
                                        style={{
                                            fontSize: "15px"
                                        }}
                                    >
                                        {courses.length} Courses
                                    </span>

                                </div>


                                {/* ================= SEARCH ================= */}

                                <div className="input-group mb-4">

                                    <span className="input-group-text bg-white">
                                        🔍
                                    </span>

                                    <input
                                        type="text"
                                        className="form-control form-control-lg"
                                        placeholder="Search courses..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                {/* ================= LOADING ================= */}

                                {fetchLoading && (

                                    <div className="text-center py-5">

                                        <div
                                            className="spinner-border text-primary"
                                            role="status"
                                        ></div>

                                        <p className="text-muted mt-3">
                                            Loading courses...
                                        </p>

                                    </div>

                                )}


                                {/* ================= EMPTY ================= */}

                                {!fetchLoading &&
                                    filteredCourses.length === 0 && (

                                        <div className="text-center py-5">

                                            <div
                                                style={{
                                                    fontSize: "60px"
                                                }}
                                            >
                                                📭
                                            </div>

                                            <h5 className="fw-bold mt-3">
                                                No Courses Found
                                            </h5>

                                            <p className="text-muted">
                                                Add a course or try another search.
                                            </p>

                                        </div>

                                    )}


                                {/* ================= COURSE LIST ================= */}

                                {!fetchLoading &&

                                    filteredCourses.map(
                                        (course) => (

                                            <div
                                                key={course._id}
                                                className="card border-0 shadow-sm mb-3"
                                                style={{
                                                    borderRadius:
                                                        "16px",
                                                    background:
                                                        "#ffffff"
                                                }}
                                            >

                                                <div className="card-body p-3">

                                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                                        <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">
                                                            {course.category || "General"}
                                                        </span>
                                                        <span className="small text-muted">₹{course.price || 0}</span>
                                                    </div>

                                                    <div className="row align-items-center">


                                                        {/* ================= COURSE INFO ================= */}

                                                        <div className="col-md-8">

                                                            <div className="d-flex align-items-start">


                                                                {/* ICON */}

                                                                <div
                                                                    className="rounded-3 d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                                                                    style={{
                                                                        width:
                                                                            "58px",
                                                                        height:
                                                                            "58px",
                                                                        background:
                                                                            "linear-gradient(135deg, #e0e7ff, #dbeafe)",
                                                                        fontSize:
                                                                            "28px"
                                                                    }}
                                                                >
                                                                    📚
                                                                </div>


                                                                {/* DETAILS */}

                                                                <div
                                                                    style={{
                                                                        minWidth:
                                                                            0
                                                                    }}
                                                                >

                                                                    <h5
                                                                        className="fw-bold mb-1"
                                                                        style={{
                                                                            wordBreak:
                                                                                "break-word"
                                                                        }}
                                                                    >
                                                                        {course.title}
                                                                    </h5>


                                                                    <p
                                                                        className="text-muted small mb-2"
                                                                        style={{
                                                                            display:
                                                                                "-webkit-box",
                                                                            WebkitLineClamp:
                                                                                2,
                                                                            WebkitBoxOrient:
                                                                                "vertical",
                                                                            overflow:
                                                                                "hidden"
                                                                        }}
                                                                    >
                                                                        {course.description}
                                                                    </p>


                                                                    <div className="d-flex flex-wrap gap-2">

                                                                        <span className="badge bg-light text-primary">

                                                                            🗂️{" "}
                                                                            {course.category}

                                                                        </span>


                                                                        <span className="badge bg-success-subtle text-success">

                                                                            💰 ₹
                                                                            {course.price ||
                                                                                0}

                                                                        </span>

                                                                    </div>


                                                                    <div className="small text-muted mt-2">

                                                                        👨‍🏫{" "}
                                                                        {course.instructor ||
                                                                            "AI Learn"}

                                                                    </div>

                                                                </div>

                                                            </div>

                                                        </div>


                                                        {/* ================= ACTIONS ================= */}

                                                        <div className="col-md-4 mt-3 mt-md-0">

                                                            <div className="d-grid gap-2">


                                                                {/* MANAGE CONTENT */}

                                                                <Link
                                                                    to={`/admin/course/${course._id}/content`}
                                                                    className="btn btn-primary"
                                                                >

                                                                    📖 Manage Content

                                                                </Link>


                                                                {/* EDIT */}

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-primary"
                                                                    onClick={() =>
                                                                        handleEdit(
                                                                            course
                                                                        )
                                                                    }
                                                                >

                                                                    ✏️ Edit Course

                                                                </button>


                                                                {/* DELETE */}

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-danger"
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            course._id
                                                                        )
                                                                    }
                                                                >

                                                                    🗑️ Delete Course

                                                                </button>

                                                            </div>

                                                        </div>

                                                    </div>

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

export default AdminDashboard;