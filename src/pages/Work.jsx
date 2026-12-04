import IntroCard from "../components/IntroCard";
import ProjectCard from "../components/ProjectCard";
import AnimatedProjects from "../components/AnimatedProjects";
import { projects } from "../data/portfolio";
import "../styles/Work.css";

export default function Work({ go }) {
  return (
    <div className="page-content">
      <AnimatedProjects>
        <div className="grid">
          <IntroCard onHire={() => go("contact")} />

          {projects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
            />
          ))}
        </div>
      </AnimatedProjects>
    </div>
  );
}
