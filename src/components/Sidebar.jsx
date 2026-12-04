import { useNavigate } from "react-router-dom";
import { NAV, LINKEDIN, GITHUB } from "../data/portfolio";
import "../styles/Sidebar.css";

export default function Sidebar({ view, onPick }) {
    const navigate = useNavigate();

    return (
        <aside className="card side">
            <nav aria-label="Primary navigation">
                {NAV.map(([id, label]) => (
                    <button
                        key={id}
                        className={view === id ? "active" : ""}
                        onClick={() => onPick(id)}
                    >
                        {label}
                    </button>
                ))}
            </nav>

            <nav className="utility" aria-label="External links">
                <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    LinkedIn <span className="arrow">↗</span>
                </a>

                <a
                    href={GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    GitHub <span className="arrow">↗</span>
                </a>

                <button onClick={() => navigate("/Resume")}>
                    Resume
                </button>
            </nav>
        </aside>
    );
}
