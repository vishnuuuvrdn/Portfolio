import { useRef } from "react";
import gsap from "gsap";

export default function ProjectCard({ project: p }) {
    const cardRef = useRef(null);
    const glowRef = useRef(null);

    const handleMove = (event) => {
        const card = cardRef.current;
        const glow = glowRef.current;

        if (!card || !glow) return;

        const bounds = card.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;

        gsap.to(glow, {
            x: x - 120,
            y: y - 120,
            duration: 0.35,
            ease: "power2.out",
        });

        gsap.to(card, {
            rotateX: ((y / bounds.height) - 0.5) * -5,
            rotateY: ((x / bounds.width) - 0.5) * 5,
            duration: 0.4,
            transformPerspective: 900,
            ease: "power2.out",
        });
    };

    const handleLeave = () => {
        gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: "power3.out",
        });
    };

    return (
        <section
            ref={cardRef}
            className={`card project ${p.tone}`}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
        >
            <span ref={glowRef} className="card-glow" aria-hidden="true" />

            <span className="watermark" aria-hidden="true">
                {p.name}
            </span>

            <div className="chips">
                {p.tags.map((tag) => (
                    <span key={tag} className="chip">
                        {tag}
                    </span>
                ))}
            </div>

            <h2>{p.name}</h2>

            <p>{p.summary}</p>

            <div className="row">
                {p.link ? (
                    <a
                        className="circle"
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${p.name}`}
                    >
                        ↗
                    </a>
                ) : (
                    <span className="pill outline">Live soon</span>
                )}

                {p.github && (
                    <a
                        className="pill outline"
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </a>
                )}
            </div>
        </section>
    );
}
