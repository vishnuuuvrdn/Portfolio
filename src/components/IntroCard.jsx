import { useNavigate } from "react-router-dom";
import Portrait from "/me.jpeg";

export default function IntroCard({ onHire }) {
    const navigate = useNavigate();
    return (
        <section className="card intro">
            <img src={Portrait} alt="Vishnu Vardhan" className="avatar" />
            <p className="hello">Hi, I’m Vishnu Vardhan</p>
            <h1>Aspiring Web developer, Building and learning cool tech</h1>
            <div className="row">
                <button className="pill dark" onClick={() => navigate("/Resume")}>Resume</button>
                <button className="pill ghost" onClick={onHire}>Hire me</button>
            </div>
        </section>
    );
}