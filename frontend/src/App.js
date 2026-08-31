import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import API from "./services/api";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/StudentDashboard";

import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import CourseLearning from "./pages/CourseLearning";
import AdminDashboard from "./pages/AdminDashboard";
import AddCourse from "./pages/AddCourse";
import ManageCourseContent from "./pages/ManageCourseContent";

function FloatingAIWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAsk = async () => {
        const trimmed = question.trim();

        if (!trimmed) {
            setError("Please type your question first.");
            return;
        }

        setError("");
        setLoading(true);
        setAnswer("");

        try {
            const token = localStorage.getItem("token");
            const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
            const response = await API.post("/ai/ask", { question: trimmed }, config);
            setAnswer(response.data?.answer || "AI could not answer this question right now.");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to get an AI response right now.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="floating-ai-widget">
            <button
                type="button"
                className="floating-ai-toggle"
                onClick={() => setIsOpen((prev) => !prev)}
            >
                <span>🤖</span>
                {isOpen ? "Close AI" : "AI Help"}
            </button>

            {isOpen && (
                <div className="floating-ai-panel">
                    <div className="floating-ai-header">
                        <div className="floating-ai-icon">🤖</div>
                        <div>
                            <strong>AI Learning Assistant</strong>
                            <small>Ask anytime</small>
                        </div>
                    </div>

                    <textarea
                        value={question}
                        onChange={(event) => setQuestion(event.target.value)}
                        placeholder="Ask any study question..."
                        rows="4"
                        disabled={loading}
                    />

                    {error && <div className="floating-ai-error">⚠️ {error}</div>}

                    <button
                        type="button"
                        className="floating-ai-button"
                        onClick={handleAsk}
                        disabled={loading || !question.trim()}
                    >
                        {loading ? "Thinking..." : "Ask AI"}
                    </button>

                    {answer && (
                        <div className="floating-ai-answer">
                            <div className="floating-ai-answer-title">AI Answer</div>
                            <p>{answer}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <div className="app-shell">

                    {/* ================= NAVBAR ================= */}
                    <Navbar />

                    <Routes>

                    {/* ================= HOME ================= */}
                    <Route
                        path="/"
                        element={<Home />}
                    />

                    {/* ================= AUTH ================= */}
                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    {/* ================= STUDENT ================= */}
                    <Route
                        path="/dashboard"
                        element={<StudentDashboard />}
                    />

                    {/* ================= COURSES ================= */}
                    <Route
                        path="/courses"
                        element={<Courses />}
                    />

                    {/* ================= COURSE DETAILS ================= */}
                    <Route
                        path="/course/:id"
                        element={<CourseDetails />}
                    />

                    {/* ================= COURSE LEARNING ================= */}
                    <Route
                        path="/course/:id/learn"
                        element={<CourseLearning />}
                    />

                    {/* ================= ADMIN DASHBOARD ================= */}
                    <Route
                        path="/admin"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

                    {/* ================= ADD COURSE ================= */}
                    <Route
                        path="/admin/add-course"
                        element={<AddCourse />}
                    />

                    {/* ================= MANAGE COURSE CONTENT ================= */}
                    <Route
                        path="/admin/course/:id/content"
                        element={<ManageCourseContent />}
                    />

                    {/* ================= 404 ================= */}
                    <Route
                        path="*"
                        element={
                            <div className="simple-404">
                                <div className="emoji">🤖</div>
                                <h1 className="display-4 fw-bold mb-3">
                                    404
                                </h1>

                                <h3 className="mb-3">
                                    Page Not Found
                                </h3>

                                <p className="text-muted mb-4">
                                    The page you are looking for does not exist.
                                </p>

                                <a href="/" className="btn btn-primary px-4">
                                    ← Go Home
                                </a>
                            </div>
                        }
                    />

                    </Routes>

                    <FloatingAIWidget />

                </div>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;