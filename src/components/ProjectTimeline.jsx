export default function ProjectTimeline({ projects }) {
    return (
        <ol className="timeline">
            {projects.map((p) => (
                <li key={p.name}>
                    <div className="tl-head">
                        <h3>{p.name}</h3>

                        <div className="row">
                            {p.github && (
                                <a
                                    className="pill outline-dark"
                                    href={p.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    GitHub
                                </a>
                            )}

                            {p.link && (
                                <a
                                    className="pill dark"
                                    href={p.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Visit
                                </a>
                            )}
                        </div>
                    </div>

                    <p className="tech">{p.tech}</p>
                    <p className="desc">{p.description}</p>
                </li>
            ))}
        </ol>
    );
}
