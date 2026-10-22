export default function ProjectCard({ project: p }) {
    return (
        <section className={`card project ${p.tone}`}>
            <span className="watermark" aria-hidden="true">{p.name}</span>
            <div className="chips">
                {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <h2>{p.name}</h2>
            <p>{p.summary}</p>
            <div className="row">
                {p.link
                    ? <a className="circle" href={p.link} aria-label={`Visit ${p.name}`}>↗</a>
                    : <span className="pill outline">Live soon</span>}
                {p.github && (
                    <a className="pill outline" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                )}
            </div>
        </section>
    );
}