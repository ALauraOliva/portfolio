import React, { useState } from "react";
import { FiLock, FiExternalLink, FiGithub } from "react-icons/fi";
import { useLang } from "../hooks/useLang";
import { ProjectItem } from "../types/portfolio";

interface ProjectProps {
  project: ProjectItem;
}

const Project: React.FC<ProjectProps> = ({ project }) => {
  const [activeSlide, setActiveSlide] = useState<0 | 1>(0);
  const { language, messages } = useLang();

  const sectionStyle = {
    backgroundColor: project.theme.background,
    "--project-heading": project.theme.heading,
    "--project-accent": project.theme.accent,
    "--project-text": project.theme.text,
  } as React.CSSProperties;

  return (
    <section
      id={project.slug}
      className="project_section"
      style={sectionStyle}
      aria-label={project.name}
    >
      <div
        className="project_slides"
        style={{
          transform: `translateX(${activeSlide === 0 ? "0%" : "-50%"})`,
        }}
      >
        <article className="project_slide">
          <h1>{project.name}</h1>

          <div className="project_content">
            <div className="project_resume">
              <p>
                {project.summary[language]}
                <br />
                <br />
                <span>{project.details[language]}</span>
              </p>

              <ul className="project_links">
                {project.deployUrl && (
                  <li className="tooltip-wrapper">
                    <a
                      href={project.deployUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} - ${messages.projects.deployLabel}`}
                    >
                      <FiExternalLink size={24} aria-hidden="true" />
                    </a>
                    <span className="custom-tooltip" role="tooltip">
                      {messages.projects.deployLabel}
                    </span>
                  </li>
                )}

                {project.githubUrl && (
                  <li className="tooltip-wrapper">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} - ${messages.projects.repositoryLabel}`}
                    >
                      <FiGithub size={24} aria-hidden="true" />
                    </a>
                    <span className="custom-tooltip" role="tooltip">
                      {messages.projects.repositoryLabel}
                    </span>
                  </li>
                )}

                {project.isPrivateRepo && (
                  <li className="project_privateBadge">
                    <FiLock size={16} aria-hidden="true" />
                    <span>{messages.projects.privateRepoLabel}</span>
                  </li>
                )}
              </ul>
            </div>

            <div className="project_subContent">
              <span className="project_date">{project.date[language]}</span>
              <h2>{messages.projects.roleLabel}</h2>
              <div className="project_roles">
                {project.roles[language].map((role) => (
                  <span key={role}>{role}</span>
                ))}
              </div>
              <h2>{messages.projects.stackLabel}</h2>
              <div className="project_techs">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </article>

        <article className="project_slide project_slide--overview">
          {project.images ? (
            <div className="project_imgs_cont">
              <div className="project_position">
                <img
                  src={project.images.primary}
                  alt={project.images.altPrimary[language]}
                  className="img1"
                  loading="lazy"
                />
                {project.images.secondary && (
                  <img
                    src={project.images.secondary}
                    alt={project.images.altSecondary?.[language] ?? project.name}
                    className="img2"
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="project_overviewCard">
              <span className="project_date">{project.date[language]}</span>
              <h2>{project.name}</h2>
              <p>{project.details[language]}</p>
              <div className="project_techs">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project_overviewActions">
                {project.deployUrl && (
                  <a
                    href={project.deployUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project_actionBtn"
                  >
                    <FiExternalLink size={18} aria-hidden="true" />
                    <span>{messages.projects.deployLabel}</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project_actionBtn project_actionBtn--outline"
                  >
                    <FiGithub size={18} aria-hidden="true" />
                    <span>{messages.projects.repositoryLabel}</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </article>
      </div>

      <div className="project_navigation" role="tablist" aria-label={`${project.name} slides`}>
        <button
          type="button"
          role="tab"
          aria-selected={activeSlide === 0}
          aria-label={messages.projects.viewDetailsLabel}
          className={`bar ${activeSlide === 0 ? "bar--active" : ""}`}
          onClick={() => setActiveSlide(0)}
        >
          <img src="/static/svg/arrowLeft.svg" alt="" aria-hidden="true" />
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeSlide === 1}
          aria-label={messages.projects.viewHighlightsLabel}
          className={`bar ${activeSlide === 1 ? "bar--active" : ""}`}
          onClick={() => setActiveSlide(1)}
        >
          <img src="/static/svg/arrowRigth.svg" alt="" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default Project;
