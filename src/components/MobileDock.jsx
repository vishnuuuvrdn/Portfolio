import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { NAV, LINKEDIN, GITHUB } from "../data/portfolio";
import Icon from "./Icon";
import "../styles/MobileDock.css";

export default function MobileDock({ view, onPick }) {
    const [menu, setMenu] = useState(false);
    const navigate = useNavigate();

    const choose = (id) => {
        setMenu(false);
        onPick(id);
    };

    return (
        <>
            {menu && (
                <div
                    className="scrim"
                    onClick={() => setMenu(false)}
                    aria-hidden="true"
                />
            )}

            <div className="tabbar">
                <div className="tabs">
                    {NAV.map(([id, label]) => (
                        <button
                            key={id}
                            className={view === id ? "active" : ""}
                            onClick={() => choose(id)}
                        >
                            <Icon name={id} />
                            {label}
                        </button>
                    ))}
                </div>

                <div className="hi-wrap">
                    {menu && (
                        <div className="menu" role="menu">
                            <a
                                href={LINKEDIN}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMenu(false)}
                            >
                                LinkedIn
                            </a>

                            <a
                                href={GITHUB}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMenu(false)}
                            >
                                GitHub
                            </a>

                            <button
                                onClick={() => {
                                    setMenu(false);
                                    navigate("/Resume");
                                }}
                            >
                                Resume
                            </button>
                        </div>
                    )}

                    <button
                        className="hi"
                        aria-expanded={menu}
                        aria-label="Open contact menu"
                        onClick={() => setMenu(!menu)}
                    >
                        <Icon name="hi" />
                        Say hi
                    </button>
                </div>
            </div>
        </>
    );
}
