import ContactForm from "../components/ContactForm";
import { EMAIL, LINKEDIN, GITHUB } from "../data/portfolio";
import Magnetic from "../components/Magnetic";
import "../styles/Contact.css";

export default function Contact() {
    return (
        <div className="page-content">
            <div className="grid two">
                <section className="card">
                    <h2>Let’s work together</h2>

                    <span className="status">
                        <i />
                        Available
                    </span>

                    <p className="bio">
                        Tell me what you’re building. I usually reply within a
                        day.
                    </p>

                    <div className="row">
                        <Magnetic>
                            <a
                                className="pill dark"
                                href={LINKEDIN}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn ↗
                            </a>
                        </Magnetic>

                        <Magnetic>
                            <a
                                className="pill dark"
                                href={GITHUB}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub ↗
                            </a>
                        </Magnetic>

                        <Magnetic>
                            <a
                                className="pill dark"
                                href={`mailto:${EMAIL}`}
                            >
                                Email
                            </a>
                        </Magnetic>
                    </div>
                </section>

                <ContactForm />
            </div>
        </div>
    );
}
