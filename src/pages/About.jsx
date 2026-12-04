import { useNavigate } from "react-router-dom";
import Portrait from "/me.jpeg";
import ProjectTimeline from "../components/ProjectTimeline";
import { projects } from "../data/portfolio";
import Magnetic from "../components/Magnetic";
import "../styles/About.css";

export default function About() {
    const navigate = useNavigate();

    return (
        <div className="page-content">
            <div className="grid two">
                <section className="card">
                    <img
                        src={Portrait}
                        alt="Vishnu Vardhan"
                        className="portrait"
                    />

                    <h2>Full-Stack developer</h2>

                    <p className="bio">
                        Final-year student in Computer Science at Parul
                        Institute of Engineering and Technology. Passionate
                        about web development and the MERN stack. I create
                        intuitive and aesthetic user experiences by combining
                        design and development.
                    </p>

                    <div className="chips dark-chips">
                        <span className="chip">Web Developer</span>
                        <span className="chip">MERN Stack</span>
                        <span className="chip">C++ / DSA</span>
                    </div>

                    <div className="row">
                        <Magnetic>
                            <button
                                className="pill dark"
                                onClick={() => navigate("/Resume")}
                            >
                                View my resume ↗
                            </button>
                        </Magnetic>
                    </div>
                </section>

                <section className="card">
                    <h2>Projects</h2>
                    <ProjectTimeline projects={projects} />
                </section>
            </div>
        </div>
    );
}
