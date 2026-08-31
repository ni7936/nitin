import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";

function StudentDashboard() {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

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

            const response = await API.get(
                "/enrollment/my-courses",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setCourses(
                response.data.courses || []
            );

        } catch (error) {

            console.log(error);

            setError(
                error.response?.data?.message ||
                "Unable to load dashboard"
            );

        } finally {

            setLoading(false);

        }

    };


    if (loading) {

        return (
            <div className="container py-5 text-center">

                <div className="spinner-border text-primary"></div>

                <p className="mt-3">
                    Loading dashboard...
                </p>

            </div>
        );

    }

    const totalProgress = courses.length > 0 ? 72 : 0;

    return (

        <div className="min-vh-100 py-5 dashboard-shell">

            <div className="container">

                <div className="mb-4 dashboard-header-card">
                    <div>
                        <span className="dashboard-eyebrow">Student Portal</span>
                        <h1 className="fw-bold mb-2">
                            Welcome back, learner! 🎓
                        </h1>
                        <p className="mb-0 text-muted">
                            Continue your learning journey with free access to all courses.
                        </p>
                    </div>

                    <Link to="/courses" className="btn btn-primary btn-lg dashboard-cta">
                        Explore Courses
                    </Link>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <div className="row g-4 mb-5">

                    <div className="col-md-4">
                        <div className="dashboard-stat-card stat-blue">
                            <div className="stat-icon">📚</div>
                            <div>
                                <h6>Enrolled Courses</h6>
                                <h2>{courses.length}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="dashboard-stat-card stat-green">
                            <div className="stat-icon">📈</div>
                            <div>
                                <h6>Learning Progress</h6>
                                <h2>{totalProgress}%</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="dashboard-stat-card stat-purple">
                            <div className="stat-icon">🏆</div>
                            <div>
                                <h6>Certificates</h6>
                                <h2>{courses.length > 0 ? 1 : 0}</h2>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3 className="fw-bold mb-0">
                        Your Learning
                    </h3>

                    <Link to="/courses" className="btn btn-outline-primary">
                        Browse All
                    </Link>
                </div>

                {courses.length === 0 ? (

                    <div className="card border-0 shadow-sm dashboard-empty-card">

                        <div className="card-body text-center py-5">

                            <div style={{ fontSize: "60px" }}>📚</div>

                            <h4 className="fw-bold mt-3">
                                No courses yet
                            </h4>

                            <p className="text-muted">
                                Start learning by opening a free course from the catalog.
                            </p>

                            <Link to="/courses" className="btn btn-primary">
                                Browse Courses
                            </Link>

                        </div>

                    </div>

                ) : (

                    <div className="row g-4">

                        {courses.map((enrollment) => {

                            const course = enrollment.course;

                            if (!course) {
                                return null;
                            }

                            return (

                                <div className="col-md-6 col-lg-4" key={enrollment._id}>

                                    <div className="card h-100 border-0 shadow-sm dashboard-course-card">

                                        <div className="dashboard-course-visual">
                                            <span>🎓</span>
                                        </div>

                                        <div className="card-body">

                                            <span className="badge bg-primary mb-2">
                                                {course.category}
                                            </span>

                                            <h5 className="fw-bold">
                                                {course.title}
                                            </h5>

                                            <p className="text-muted mb-3">
                                                {course.description}
                                            </p>

                                            <div className="dashboard-meta-row">
                                                <span>Progress</span>
                                                <strong>{72}%</strong>
                                            </div>
                                            <div className="progress mt-2 mb-3">
                                                <div className="progress-bar" style={{ width: "72%" }}></div>
                                            </div>

                                            <Link to={`/course/${course._id}/learn`} className="btn btn-primary w-100">
                                                Continue Learning
                                            </Link>

                                        </div>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                )}

            </div>

        </div>

    );

}

export default StudentDashboard;