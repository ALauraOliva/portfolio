import React, { useState } from "react";
import { useLang } from "../hooks/useLang";
import { otherProjectsData } from "../data/portfolioData";

const OtherProjects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { language, messages } = useLang();

  const total = otherProjectsData.length;
  const activeProject = otherProjectsData[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="OtherProjects"
      className="other_projects_section"
      style={
        {
          backgroundColor: activeProject.theme.background,
          "--other-heading": activeProject.theme.heading,
          "--other-text": activeProject.theme.text,
        } as React.CSSProperties
      }
      aria-label={messages.projects.otherProjectsTitle}
    >
      <header className="other_projects_header">
        <span className="other_projects_eyebrow">
          {messages.projects.otherProjectsTitle}
        </span>
        <span className="other_projects_counter">
          {activeIndex + 1} / {total}
        </span>
      </header>

      <div className="other_projects_viewport">
        <div
          className="other_projects_track"
          style={{
            width: `${total * 100}%`,
            transform: `translateX(-${(activeIndex * 100) / total}%)`,
          }}
        >
          {otherProjectsData.map((item) => (
            <article
              key={item.id}
              className="other_project_slide"
              style={{ width: `${100 / total}%` }}
            >
              <div className="other_project_inner">
                <div className="other_project_info">
                  <span className="other_project_year">{item.year}</span>
                  <h2>{item.name}</h2>
                  <p>{item.description[language]}</p>
                  <div className="other_project_tags">
                    {item.techStack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="other_project_gallery">
                  <img
                    src={item.images[0]}
                    alt={`${item.name} preview 1`}
                    className="other_img other_img--primary"
                    loading="lazy"
                  />
                  <img
                    src={item.images[1]}
                    alt={`${item.name} preview 2`}
                    className="other_img other_img--secondary"
                    loading="lazy"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        className="project_navigation"
        role="group"
        aria-label={messages.projects.otherProjectsTitle}
      >
        <button
          type="button"
          className="bar"
          onClick={handlePrev}
          aria-label={messages.projects.prevProject}
        >
          <img src="/static/svg/arrowLeft.svg" alt="" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="bar"
          onClick={handleNext}
          aria-label={messages.projects.nextProject}
        >
          <img src="/static/svg/arrowRigth.svg" alt="" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default OtherProjects;
