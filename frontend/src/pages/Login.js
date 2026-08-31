import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await API.post(
                "/auth/login",
                formData
            );

            console.log("LOGIN RESPONSE:", response.data);

            // ================= SAVE TOKEN =================

            localStorage.setItem(
                "token",
                response.data.token
            );

            // ================= SAVE USER =================

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            // ================= ROLE CHECK =================

            const user = response.data.user;

            console.log("USER ROLE:", user?.role);

            if (user?.role === "admin") {

                // ADMIN → ADMIN DASHBOARD
                navigate("/admin");

            } else {

                // STUDENT → STUDENT DASHBOARD
                navigate("/dashboard");

            }

        } catch (error) {

            console.log("LOGIN ERROR:", error);

            setError(
                error.response?.data?.message ||
                "Login failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="auth-shell">
            <div className="auth-panel">
                <div className="auth-hero">
                    <div className="auth-icon">🤖</div>
                    <h2>Welcome Back</h2>
                    <p>Login to continue learning</p>
                </div>

                <div className="auth-form">
                    {error && (
                        <div className="alert alert-danger rounded-4 border-0 shadow-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control form-control-lg rounded-4 shadow-sm"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                name="password"
                                className="form-control form-control-lg rounded-4 shadow-sm"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <div className="auth-subtext">
                        <span>Don't have an account? </span>
                        <Link to="/register">Create Account</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;