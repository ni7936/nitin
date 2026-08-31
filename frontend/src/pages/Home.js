import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Home.css";

function Home() {
    const featureCourses = [
        { name: "MERN Stack Development", tag: "Web Development", price: "Free", icon: "🚀" },
        { name: "JavaScript Mastery", tag: "Frontend", price: "Free", icon: "⚡" },
        { name: "Python for Beginners", tag: "Programming", price: "Free", icon: "🐍" },
        { name: "React + UI Design", tag: "Frontend", price: "Free", icon: "⚛️" },
        { name: "Data Structures & Algorithms", tag: "Coding", price: "Free", icon: "🧠" },
        { name: "Node.js Backend Basics", tag: "Backend", price: "Free", icon: "🟢" }
    ];

    const reasons = [
        { icon: "📚", title: "Expert-led lessons", text: "Learn through clear modules, step-by-step notes, and structured study paths created to simplify complex topics." },
        { icon: "🧠", title: "AI-powered help", text: "Ask questions anytime and get quick explanations, examples, and guidance adapted to your current lesson." },
        { icon: "🎯", title: "Career-focused skills", text: "Build practical knowledge in web development, coding, and problem solving that helps students become job ready." },
        { icon: "📈", title: "Visible progress", text: "Track milestones, complete lessons, and stay motivated with a strong sense of learning momentum." },
        { icon: "🛠️", title: "Hands-on practice", text: "Work with real project ideas, examples, and conceptual tasks that turn theory into practical learning." },
        { icon: "🤝", title: "Student-first support", text: "Every module is designed to reduce confusion, improve clarity, and make learning easier for beginners and active learners." }
    ];

    const [homeQuestion, setHomeQuestion] = useState("");
    const [homeAnswer, setHomeAnswer] = useState("");
    const [lastPrompt, setLastPrompt] = useState("");
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState("");

    const handleAskHomeAI = async () => {
        const question = homeQuestion.trim();

        if (!question) {
            setAiError("Please enter your question first.");
            return;
        }

        setAiError("");
        setAiLoading(true);
        setLastPrompt(question);
        setHomeAnswer("");

        try {
            const token = localStorage.getItem("token");
            const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

            const response = await API.post("/ai/ask", { question }, config);

            setHomeAnswer(response.data?.answer || "AI could not generate an answer right now.");
        } catch (error) {
            const message = error.response?.data?.message || "Unable to get AI answer. Please try again.";
            setAiError(message);
        } finally {
            setAiLoading(false);
        }
    };

    const handleHomeQuestionKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleAskHomeAI();
        }
    };

    const learningOutcomes = [
        {
            icon: "✅",
            title: "Understand concepts clearly",
            text: "Break difficult topics into simple explanations so students can study with confidence and consistency."
        },
        {
            icon: "💡",
            title: "Practice with guidance",
            text: "Follow structured lessons, notes, and examples that help in revision, retention, and real understanding."
        },
        {
            icon: "🚀",
            title: "Build career-ready skills",
            text: "Focus on web development, logic building, coding habits, and modern tools that improve future opportunities."
        },
        {
            icon: "🤖",
            title: "Use AI as a tutor",
            text: "Ask the AI assistant about any topic, confusion, or concept and get supportive guidance when studying."
        }
    ];

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
                            <div className="hero-content">
                                <span className="hero-badge">Trusted by 500+ learners</span>
                                <h1 className="hero-title">
                                    Learn practical skills.
                                    <br />
                                    <span>Build a stronger future.</span>
                                </h1>
                                <p className="hero-text">
                                    SkillForge helps students learn modern tech skills with guided lessons, real-world projects, and a platform designed for easy, focused learning.
                                </p>

                                <div className="hero-buttons">
                                    <Link to="/courses" className="btn btn-primary btn-lg hero-btn">
                                        Explore Free Courses
                                    </Link>
                                    <Link to="/register" className="btn btn-light btn-lg hero-btn-secondary">
                                        Start Learning
                                    </Link>
                                </div>

                                <div className="hero-trust-row">
                                    <div className="trust-pill">⭐ 4.9/5 rating</div>
                                    <div className="trust-pill">🎓 20+ courses</div>
                                    <div className="trust-pill">🤖 AI support</div>
                                </div>

                                <div className="hero-stats">
                                    <div className="stat-box">
                                        <strong>100+</strong>
                                        <span>lessons</span>
                                    </div>
                                    <div className="stat-box">
                                        <strong>20+</strong>
                                        <span>courses</span>
                                    </div>
                                    <div className="stat-box">
                                        <strong>500+</strong>
                                        <span>students</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="learning-card ai-home-spotlight">
                                <div className="floating-icon icon-one">🤖</div>
                                <div className="floating-icon icon-two">📘</div>
                                <div className="floating-icon icon-three">✨</div>

                                <div className="learning-card-top">
                                    <span className="mini-label">AI Tutor</span>
                                    <div className="course-icon">🚀</div>
                                </div>

                                <div className="learning-card-body">
                                    <h3>Ask anything. Learn faster.</h3>
                                    <p>Use the AI assistant for quick explanations, coding help, concept clarity, and study support whenever you need guidance.</p>

                                    <div className="ai-inline-box">
                                        <div className="ai-chat-thread">
                                            {lastPrompt && (
                                                <div className="ai-chat-bubble ai-chat-user">
                                                    <span className="ai-chat-label">You</span>
                                                    <p>{lastPrompt}</p>
                                                </div>
                                            )}

                                            {homeAnswer && (
                                                <div className="ai-chat-bubble ai-chat-bot">
                                                    <span className="ai-chat-label">AI Tutor</span>
                                                    <p>{homeAnswer}</p>
                                                </div>
                                            )}
                                        </div>

                                        {aiError && <div className="ai-inline-error">⚠️ {aiError}</div>}

                                        <label className="ai-inline-label">Ask your doubt</label>
                                        <textarea
                                            className="ai-inline-input"
                                            rows="3"
                                            value={homeQuestion}
                                            onChange={(e) => setHomeQuestion(e.target.value)}
                                            onKeyDown={handleHomeQuestionKeyDown}
                                            placeholder="Example: React hooks kya hote hain?"
                                            disabled={aiLoading}
                                        ></textarea>

                                        <button
                                            type="button"
                                            className="btn btn-primary ai-inline-button"
                                            onClick={handleAskHomeAI}
                                            disabled={aiLoading || !homeQuestion.trim()}
                                        >
                                            {aiLoading ? "Thinking..." : "Ask AI"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="category-strip">
                <div className="container">
                    <div className="category-chips">
                        <span>Web Development</span>
                        <span>JavaScript</span>
                        <span>Python</span>
                        <span>React</span>
                        <span>DSA</span>
                        <span>Node.js</span>
                    </div>
                </div>
            </section>

            <section className="metrics-band">
                <div className="container">
                    <div className="metrics-grid">
                        <div className="metric-card">
                            <strong>4.9/5</strong>
                            <span>student satisfaction</span>
                        </div>
                        <div className="metric-card">
                            <strong>95%</strong>
                            <span>learning completion</span>
                        </div>
                        <div className="metric-card">
                            <strong>24/7</strong>
                            <span>AI learning access</span>
                        </div>
                        <div className="metric-card">
                            <strong>20+</strong>
                            <span>career-focused courses</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features-section">
                <div className="container">
                    <div className="section-heading">
                        <span>Why students choose us</span>
                        <h2>Learning designed for clarity and growth</h2>
                        <p>
                            We focus on simple explanations, structured lessons, and practical learning so students can build confidence while moving toward better opportunities.
                        </p>
                    </div>

                    <div className="row g-4">
                        {reasons.map((item) => (
                            <div className="col-md-6 col-lg-3" key={item.title}>
                                <div className="feature-card">
                                    <div className="feature-icon">{item.icon}</div>
                                    <h4>{item.title}</h4>
                                    <p>{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="courses-preview">
                <div className="container">
                    <div className="section-heading left-heading">
                        <span>Popular courses</span>
                        <h2>Choose a path that fits your goals</h2>
                    </div>

                    <div className="row g-4">
                        {featureCourses.map((course) => (
                            <div className="col-md-6 col-lg-4" key={course.name}>
                                <div className="mini-course-card">
                                    <div className="mini-course-visual">{course.icon}</div>
                                    <div className="mini-course-body">
                                        <span>{course.tag}</span>
                                        <h4>{course.name}</h4>
                                        <div className="mini-course-footer">
                                            <strong>{course.price}</strong>
                                            <Link to="/courses">View course</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="features-section" style={{ background: "#ffffff" }}>
                <div className="container">
                    <div className="section-heading">
                        <span>What students gain</span>
                        <h2>Everything needed for a better learning experience</h2>
                        <p>
                            Students get a clear path, practical content, and AI support that makes studying easier and more productive.
                        </p>
                    </div>

                    <div className="row g-4">
                        {learningOutcomes.map((item) => (
                            <div className="col-md-6 col-lg-3" key={item.title}>
                                <div className="feature-card">
                                    <div className="feature-icon">{item.icon}</div>
                                    <h4>{item.title}</h4>
                                    <p>{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="steps-section">
                <div className="container">
                    <div className="section-heading">
                        <span>How it works</span>
                        <h2>Simple steps to start learning</h2>
                    </div>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">01</div>
                            <h4>Choose a course</h4>
                            <p>Pick a subject that matches your interest, stage, and goal whether you are a beginner or advanced student.</p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">02</div>
                            <h4>Follow guided lessons</h4>
                            <p>Learn concept by concept using organized modules, notes, examples, and daily study-friendly explanations.</p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">03</div>
                            <h4>Ask AI and improve</h4>
                            <p>Use the AI tutor to clarify doubts, practice more, and build confidence before moving to the next topic.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="testimonial-section">
                <div className="container">
                    <div className="section-heading">
                        <span>What students say</span>
                        <h2>Real feedback from active learners</h2>
                    </div>

                    <div className="testimonial-grid">
                        <div className="testimonial-card">
                            <div className="stars">★★★★★</div>
                            <p>“The lessons are very clear and easy to follow. I could understand difficult topics without getting overwhelmed.”</p>
                            <div className="student-name">Asha Verma</div>
                        </div>
                        <div className="testimonial-card">
                            <div className="stars">★★★★★</div>
                            <p>“I liked the structured flow and course notes. It made my learning much more consistent and focused.”</p>
                            <div className="student-name">Rohit Sharma</div>
                        </div>
                        <div className="testimonial-card">
                            <div className="stars">★★★★★</div>
                            <p>“The platform feels professional and helpful. I learned practical things quickly and stayed motivated.”</p>
                            <div className="student-name">Meera Patel</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <div>
                            <span>Ready to get started?</span>
                            <h2>Choose your next course and start learning today.</h2>
                            <p>Join students who are building practical knowledge with courses designed for growth and clarity.</p>
                        </div>

                        <Link to="/courses" className="btn btn-light btn-lg cta-btn">
                            Start Free Learning →
                        </Link>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="container footer-row">
                    <div>
                        <h4>SkillForge</h4>
                        <p>Practical learning for future-ready students.</p>
                    </div>

                    <div className="footer-meta">
                        <span>Courses</span>
                        <span>Study</span>
                        <span>Support</span>
                    </div>

                    <div className="text-md-end">
                        <p>© 2026 SkillForge</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Home;