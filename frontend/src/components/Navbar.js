import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {

    const navigate = useNavigate();

    // Login ke baad save ki hui user information
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    const isAdmin = token && user?.role === "admin";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">

            <div className="container">

                {/* ================= LOGO ================= */}

                <Link
                    className="navbar-brand fw-bold fs-4 text-primary d-flex align-items-center gap-2"
                    to="/"
                >
                    <span style={{ fontSize: "1.5rem" }}>🚀</span>
                    SkillForge
                </Link>


                {/* ================= MOBILE BUTTON ================= */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>


                {/* ================= NAVIGATION ================= */}

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >

                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

                        {/* HOME */}

                        <li className="nav-item">

                            <Link
                                className="nav-link fw-semibold"
                                to="/"
                            >
                                Home
                            </Link>

                        </li>


                        {/* COURSES */}

                        <li className="nav-item">

                            <Link
                                className="nav-link fw-semibold"
                                to="/courses"
                            >
                                Courses
                            </Link>

                        </li>


                        {/* DASHBOARD */}

                        {token && !isAdmin && (

                            <li className="nav-item">

                                <Link
                                    className="nav-link fw-semibold"
                                    to="/dashboard"
                                >
                                    Dashboard
                                </Link>

                            </li>

                        )}


                        {/* ================= ADMIN ================= */}

                        {isAdmin && (

                            <>
                                <li className="nav-item">

                                    <Link
                                        className="nav-link fw-semibold text-danger"
                                        to="/admin"
                                    >
                                        ⚙️ Admin
                                    </Link>

                                </li>


                                <li className="nav-item">

                                    <Link
                                        className="btn btn-primary px-3"
                                        to="/admin/add-course"
                                    >
                                        ➕ Add Course
                                    </Link>

                                </li>
                            </>

                        )}


                        {/* ================= LOGIN ================= */}

                        {!token && (

                            <li className="nav-item">

                                <Link
                                    className="nav-link fw-semibold"
                                    to="/login"
                                >
                                    Login
                                </Link>

                            </li>

                        )}


                        {/* ================= REGISTER ================= */}

                        {!token && (

                            <li className="nav-item">

                                <Link
                                    className="btn btn-primary px-4"
                                    to="/register"
                                >
                                    Get Started
                                </Link>

                            </li>

                        )}


                        {/* ================= LOGOUT ================= */}

                        {token && (

                            <li className="nav-item">

                                <button
                                    className="btn btn-outline-danger px-3"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>

                            </li>

                        )}

                        {/* ================= THEME TOGGLE ================= */}
                        <li className="nav-item ms-lg-2">
                            <ThemeToggle />
                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;