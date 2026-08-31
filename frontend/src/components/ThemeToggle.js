import { useTheme } from "../context/ThemeContext";
import "./ThemeToggle.css";

function ThemeToggle() {
    const { toggleTheme, isDark } = useTheme();

    return (
        <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
            aria-label="Toggle Theme"
        >
            <span className="theme-icon">
                {isDark ? "🌙" : "☀️"}
            </span>
            <span className="theme-label">
                {isDark ? "Dark" : "Light"}
            </span>
        </button>
    );
}

export default ThemeToggle;
