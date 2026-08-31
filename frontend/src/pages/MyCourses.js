import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";

function MyCourses() {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        fetchMyCourses();

    }, []);


    const fetchMyCourses = async () => {

        const token = localStorage.getItem("token");

        if (!token) {

            setError("Please login to view your courses");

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
                "Unable to load your courses"
            );

        } finally {

            setLoading(false);

        }

    };


    // ================= LOADING =================

    if (loading) {

        return (

            <div className="container py-5 text-center">

                <div
                    className="spinner-border text-primary"
                ></div>

                <p className="mt-3">
                    Loading your courses...
                </p>

            </div>

        );

    }


    return (

        <div className="bg-light min-vh-100 py-5">

            <div className="container">


                {/* HEADER */}

                <div className="mb-4">

                    <h1 className="fw-bold">
                        My Courses
                    </h1>

                    <p className="text-muted">
                        Courses you are enrolled in
                    </p>

                </div>


                {/* ERROR */}

                {error && (

                    <div className="alert alert-danger">
                        {error}
                    </div>

                )}


                {/* NO COURSES */}

                {!error && courses.length === 0 && (

                    <div className="card border-0 shadow-sm">

                        <div className="card-body text-center py-5">

                            <div
                                style={{
                                    fontSize: "60px"
                                }}
                            >
                                📚
                            </div>

                            <h3 className="fw-bold mt-3">
                                No Courses Yet
                            </h3>

                            <p className="text-muted">
                                You haven't enrolled in any course yet.
                            </p>

                            <Link
                                to="/courses"
                                className="btn btn-primary"
                            >
                                Explore Courses
                            </Link>

                        </div>

                    </div>

                )}


                {/* COURSES */}

                {courses.length > 0 && (

                    <div className="row g-4">

                        {courses.map((enrollment) => {

                            const course =
                                enrollment.course;

                            if (!course) {
                                return null;
                            }


                            return (

                                <div
                                    className="col-md-6 col-lg-4"
                                    key={enrollment._id}
                                >

                                    <div className="card h-100 border-0 shadow-sm">


                                        {/* COURSE IMAGE */}

                                        <div
                                            className="bg-primary text-white d-flex align-items-center justify-content-center"
                                            style={{
                                                height: "180px"
                                            }}
                                        >

                                            <span
                                                style={{
                                                    fontSize: "60px"
                                                }}
                                            >
                                                🎓
                                            </span>

                                        </div>


                                        {/* CARD BODY */}

                                        <div className="card-body">

                                            <span className="badge bg-primary mb-2">
                                                {course.category}
                                            </span>


                                            <h5 className="fw-bold">
                                                {course.title}
                                            </h5>


                                            <p className="text-muted">
                                                {course.description}
                                            </p>


                                            <Link
                                                to={`/courses/${course._id}`}
                                                className="btn btn-outline-primary w-100"
                                            >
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

export default MyCourses;