import React from "react";
import { useLang } from "../hooks/useLang";
import { projectsData } from "../data/portfolioData";

const Projects: React.FC = () => {
  const { messages } = useLang();

  return (
    <section
      id="projects"
      className="projects_section"
      aria-label={messages.projects.title}
    >
      <h1>{messages.projects.title}</h1>
      <ul>
        {projectsData.map((project) => (
          <li key={project.id}>
            <a href={`#${project.slug}`}>{project.name}</a>
          </li>
        ))}
        <li>
          <a href="#OtherProjects">{messages.projects.otherProjectsTitle}</a>
        </li>
      </ul>
    </section>
  );
};

export default Projects;
