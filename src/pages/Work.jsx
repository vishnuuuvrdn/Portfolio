import IntroCard from "../components/IntroCard";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolio";
import "../styles/Work.css";

export default function Work({ go }) {
  return (
    <div className="grid">
      <IntroCard onHire={() => go("contact")} />
      {projects.map((p) => <ProjectCard key={p.name} project={p} />)}
    </div>
  );
}