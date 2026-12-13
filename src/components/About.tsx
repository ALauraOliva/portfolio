import React from "react";
import {
  SiAmazonaws,
  SiCss3,
  SiCypress,
  SiDotnet,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJira,
  SiKubernetes,
  SiMicrosoftsqlserver,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReactquery,
  SiSpringboot,
  SiStorybook,
  SiTypescript,
} from "react-icons/si";
import { FaDatabase, FaServer, FaWpforms } from "react-icons/fa";
import { useLang } from "../hooks/useLang";
import {
  techCategoriesOrder,
  techStackData,
  timelineData,
} from "../data/portfolioData";
import { TechItem } from "../types/portfolio";

const renderFallbackIcon = (techId: string) => {
  switch (techId) {
    case "nextjs":
      return <SiNextdotjs className="tech-fallback-icon" aria-hidden="true" />;
    case "typescript":
      return <SiTypescript className="tech-fallback-icon" aria-hidden="true" />;
    case "javascript":
      return <SiJavascript className="tech-fallback-icon" aria-hidden="true" />;
    case "html":
      return <SiHtml5 className="tech-fallback-icon" aria-hidden="true" />;
    case "css":
      return <SiCss3 className="tech-fallback-icon" aria-hidden="true" />;
    case "tanstack-query":
      return <SiReactquery className="tech-fallback-icon" aria-hidden="true" />;
    case "formik":
      return <FaWpforms className="tech-fallback-icon" aria-hidden="true" />;
    case "nodejs":
      return <SiNodedotjs className="tech-fallback-icon" aria-hidden="true" />;
    case "dotnet":
      return <SiDotnet className="tech-fallback-icon" aria-hidden="true" />;
    case "spring-boot":
      return <SiSpringboot className="tech-fallback-icon" aria-hidden="true" />;
    case "rest-apis":
      return <FaServer className="tech-fallback-icon" aria-hidden="true" />;
    case "postgresql":
      return <SiPostgresql className="tech-fallback-icon" aria-hidden="true" />;
    case "sqlserver":
      return <SiMicrosoftsqlserver className="tech-fallback-icon" aria-hidden="true" />;
    case "mysql":
      return <SiMysql className="tech-fallback-icon" aria-hidden="true" />;
    case "kubernetes":
      return <SiKubernetes className="tech-fallback-icon" aria-hidden="true" />;
    case "aws":
      return <SiAmazonaws className="tech-fallback-icon" aria-hidden="true" />;
    case "jest":
      return <SiJest className="tech-fallback-icon" aria-hidden="true" />;
    case "cypress":
      return <SiCypress className="tech-fallback-icon" aria-hidden="true" />;
    case "storybook":
      return <SiStorybook className="tech-fallback-icon" aria-hidden="true" />;
    case "jira":
      return <SiJira className="tech-fallback-icon" aria-hidden="true" />;
    case "watermelondb":
    default:
      return <FaDatabase className="tech-fallback-icon" aria-hidden="true" />;
  }
};

const About: React.FC = () => {
  const { language, messages } = useLang();

  return (
    <section id="about" className="about_section" aria-label={messages.about.title}>
      <div className="about_title">
        <h1>{messages.about.title}</h1>
      </div>

      <article className="about_info">
        <div className="about_resume">
          <p>
            <span>{messages.about.p1Lead}</span> {messages.about.p1Body}{" "}
            <span>{messages.about.p1Focus}</span> {messages.about.p1Tail}
          </p>
          <p>{messages.about.p2}</p>
        </div>

        <div className="title_content">
          <div className="about_line" aria-hidden="true" />
          <h2>{messages.about.techTitle}</h2>
        </div>

        <div className="about_categories">
          {techCategoriesOrder.map((category) => {
            const categoryItems: TechItem[] = techStackData.filter(
              (tech) => tech.category === category
            );

            return (
              <div key={category} className="about_category">
                <h3>{messages.about.categories[category]}</h3>
                <div className="about_stack">
                  {categoryItems.map((tech) => (
                    <figure key={tech.id}>
                      {tech.iconPath ? (
                        <img
                          src={tech.iconPath}
                          alt={tech.name}
                          loading="lazy"
                          width={45}
                          height={45}
                        />
                      ) : (
                        renderFallbackIcon(tech.id)
                      )}
                      <figcaption>{tech.name}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="title_content">
          <h2>{messages.about.experienceTitle}</h2>
          <div className="about_line" aria-hidden="true" />
        </div>

        <div className="timeline_cont">
          <section aria-label={messages.about.experienceTitle}>
            {timelineData.map((entry) => {
              const iconSrc =
                entry.type === "work"
                  ? "/static/svg/workIcon.svg"
                  : "/static/svg/graduateIcon.svg";

              return (
                <div
                  className={`line ${entry.isCurrent ? "line--current" : ""}`}
                  key={entry.id}
                >
                  <img
                    src={iconSrc}
                    alt={entry.type === "work" ? "Work" : "Education"}
                    loading="lazy"
                    width={40}
                    height={40}
                  />
                  <div className="details">
                    <div className="details_meta">
                      <span>{entry.period[language]}</span>
                      {entry.isCurrent && (
                        <span className="badge_current">
                          {messages.about.currentBadge}
                        </span>
                      )}
                    </div>
                    <h3>
                      {entry.role[language]} | {entry.organization}
                    </h3>
                    <small className="details_location">
                      {entry.location[language]}
                    </small>
                  </div>
                  <p>{entry.description[language]}</p>
                  {entry.highlights[language].length > 0 && (
                    <ul className="timeline_highlights">
                      {entry.highlights[language].map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>
        </div>
      </article>
    </section>
  );
};

export default About;
