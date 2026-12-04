import { useNavigate } from "react-router-dom";
import Portrait from "/me.jpeg";
import Magnetic from "./Magnetic";
import TextReveal from "./TextReveal";

export default function IntroCard({ onHire }) {
    const navigate = useNavigate();

    return (
        <section className="card intro">
            <img src={Portrait} alt="Vishnu Vardhan" className="avatar" />

            <p className="hello">Hi, I’m Vishnu Vardhan</p>

            <h1>
                <TextReveal>
                    Aspiring Web developer, building and learning cool tech
                </TextReveal>
            </h1>

            <div className="row">
                <Magnetic>
                    <button
                        className="pill dark"
                        onClick={() => navigate("/Resume")}
                    >
                        Resume
                    </button>
                </Magnetic>

                <Magnetic>
                    <button className="pill ghost" onClick={onHire}>
                        Hire me
                    </button>
                </Magnetic>
            </div>
        </section>
    );
}
