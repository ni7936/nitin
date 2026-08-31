import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

const categories = [
    "Web Development",
    "Programming",
    "Artificial Intelligence",
    "Data Structures",
    "Database",
    "Full Stack Development"
];

const initialForm = {
    title: "",
    description: "",
    instructor: "",
    price: "",
    category: "",
    thumbnail: ""
};

function AddCourse() {
    const navigate = useNavigate();
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        const token = localStorage.getItem("token");

        if (!token) {
            setError("Please login as admin first");
            setLoading(false);
            return;
        }

        try {
            const response = await API.post(
                "/courses",
                {
                    title: form.title,
                    description: form.description,
                    instructor: form.instructor,
                    price: Number(form.price) || 0,
                    category: form.category,
                    thumbnail: form.thumbnail
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSuccess(response.data.message || "Course created successfully");
            setForm(initialForm);

            setTimeout(() => {
                navigate("/admin/dashboard");
            }, 1000);
        } catch (err) {
            console.log(err);
            setError(err.response?.data?.message || "Unable to create course");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "radial-gradient(circle at top left, #eef4ff 0%, #f8fbff 35%, #edf6ff 100%)",
            padding: "40px 16px"
        }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-11">
                        <div className="card border-0 shadow-lg" style={{ borderRadius: "32px", overflow: "hidden", background: "rgba(255,255,255,0.9)" }}>
                            <div className="row g-0">
                                <div className="col-lg-4" style={{
                                    background: "linear-gradient(160deg, #0f172a 0%, #1d4ed8 45%, #60a5fa 100%)",
                                    color: "white",
                                    padding: "32px"
                                }}>
                                    <div className="d-flex flex-column h-100 justify-content-between">
                                        <div>
                                            <span className="badge rounded-pill px-3 py-2 mb-3" style={{ background: "rgba(255,255,255,0.14)", letterSpacing: "0.08em" }}>
                                                ADMIN PANEL
                                            </span>
                                            <h2 className="fw-bold mb-3">Course Preview</h2>
                                            <div className="rounded-4 overflow-hidden shadow-sm border border-white border-opacity-25" style={{ height: "180px", background: "rgba(255,255,255,0.12)" }}>
                                                {form.thumbnail ? (
                                                    <img
                                                        src={form.thumbnail}
                                                        alt="Course thumbnail"
                                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                    />
                                                ) : (
                                                    <div className="d-flex align-items-center justify-content-center h-100 text-center px-3" style={{ fontSize: "18px", color: "#dbeafe" }}>
                                                        Add a thumbnail URL to preview your course
                                                    </div>
                                                )}
                                            </div>
                                            <h3 className="mt-4 fw-bold" style={{ minHeight: "46px" }}>
                                                {form.title || "Course title goes here"}
                                            </h3>
                                            <p className="text-white-50 mb-4" style={{ minHeight: "72px" }}>
                                                {form.description || "Write a compelling course description here to attract learners."}
                                            </p>
                                        </div>

                                        <div className="rounded-4 p-3" style={{ background: "rgba(255,255,255,0.08)" }}>
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="text-white-50">Instructor</span>
                                                <strong>{form.instructor || "AI Learn"}</strong>
                                            </div>
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="text-white-50">Category</span>
                                                <strong>{form.category || "Select category"}</strong>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <span className="text-white-50">Price</span>
                                                <strong>₹{form.price || "0"}</strong>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-lg-8">
                                    <div className="card-body p-4 p-md-5">
                                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                                            <div>
                                                <p className="text-primary fw-bold mb-1" style={{ letterSpacing: "0.08em", fontSize: "12px" }}>
                                                    CREATE COURSE
                                                </p>
                                                <h2 className="fw-bold mb-0">Add New Course</h2>
                                            </div>
                                            <button
                                                type="button"
                                                className="btn btn-light border-0 shadow-sm rounded-pill px-3"
                                                onClick={() => navigate("/admin/dashboard")}
                                            >
                                                Back to dashboard
                                            </button>
                                        </div>

                                        {success && (
                                            <div className="alert alert-success border-0 shadow-sm rounded-4 mb-4">
                                                <strong>✅</strong> {success}
                                            </div>
                                        )}

                                        {error && (
                                            <div className="alert alert-danger border-0 shadow-sm rounded-4 mb-4">
                                                <strong>⚠️</strong> {error}
                                            </div>
                                        )}

                                        <form onSubmit={handleSubmit}>
                                            <div className="mb-4">
                                                <label className="form-label fw-semibold">Course Title</label>
                                                <input
                                                    type="text"
                                                    name="title"
                                                    className="form-control form-control-lg border-0 shadow-sm rounded-4"
                                                    style={{ background: "#f8fbff" }}
                                                    placeholder="e.g. Complete MERN Stack Course"
                                                    value={form.title}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="mb-4">
                                                <label className="form-label fw-semibold">Description</label>
                                                <textarea
                                                    name="description"
                                                    className="form-control border-0 shadow-sm rounded-4"
                                                    style={{ background: "#f8fbff", minHeight: "140px" }}
                                                    placeholder="Write a clear and engaging description for students..."
                                                    value={form.description}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="row g-3 mb-4">
                                                <div className="col-md-6">
                                                    <label className="form-label fw-semibold">Instructor</label>
                                                    <input
                                                        type="text"
                                                        name="instructor"
                                                        className="form-control form-control-lg border-0 shadow-sm rounded-4"
                                                        style={{ background: "#f8fbff" }}
                                                        placeholder="Instructor name"
                                                        value={form.instructor}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label fw-semibold">Price (₹)</label>
                                                    <div className="input-group input-group-lg">
                                                        <span className="input-group-text border-0 shadow-sm bg-white">₹</span>
                                                        <input
                                                            type="number"
                                                            name="price"
                                                            className="form-control border-0 shadow-sm rounded-end-4"
                                                            style={{ background: "#f8fbff" }}
                                                            placeholder="499"
                                                            min="0"
                                                            value={form.price}
                                                            onChange={handleChange}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="row g-3 mb-4">
                                                <div className="col-md-6">
                                                    <label className="form-label fw-semibold">Category</label>
                                                    <select
                                                        name="category"
                                                        className="form-select form-select-lg border-0 shadow-sm rounded-4"
                                                        style={{ background: "#f8fbff" }}
                                                        value={form.category}
                                                        onChange={handleChange}
                                                        required
                                                    >
                                                        <option value="">Select Category</option>
                                                        {categories.map((item) => (
                                                            <option key={item} value={item}>
                                                                {item}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label fw-semibold">Thumbnail URL</label>
                                                    <input
                                                        type="url"
                                                        name="thumbnail"
                                                        className="form-control form-control-lg border-0 shadow-sm rounded-4"
                                                        style={{ background: "#f8fbff" }}
                                                        placeholder="https://example.com/course-image.jpg"
                                                        value={form.thumbnail}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>

                                            <div className="d-flex flex-wrap gap-3 mt-4">
                                                <button
                                                    type="submit"
                                                    className="btn btn-primary btn-lg px-4 rounded-pill shadow-sm"
                                                    disabled={loading}
                                                >
                                                    {loading ? "Creating..." : "Create Course"}
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-secondary btn-lg px-4 rounded-pill"
                                                    onClick={() => navigate("/admin/dashboard")}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddCourse;