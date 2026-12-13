import React from "react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { HiDocumentText } from "react-icons/hi2";
import { useLang } from "../hooks/useLang";
import { profileData } from "../data/portfolioData";

const Home: React.FC = () => {
  const { language, messages, toggleLanguage } = useLang();
  const isSpanish = language === "es-ES";
  const ringChars = profileData.ringText.split("");
  const deg = 360 / ringChars.length;
  const activeCv = profileData.cv[language];

  return (
    <section id="home" className="home_section" aria-label="Hero">
      <article className="home_left">
        <div className="home_spinning" aria-hidden="true">
          <p>
            {ringChars.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                style={{ transform: `rotate(${deg * index}deg)` }}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>
        <div className="home_photoFrame">
          <img
            src={profileData.photo}
            alt={messages.home.photoAlt}
            className="home_photo"
            width={250}
            height={250}
            decoding="async"
          />
        </div>
      </article>

      <article className="home_right">
        <div className="home_rightContainer">
          <input
            type="checkbox"
            className="toggle"
            id="lang-toggle"
            checked={isSpanish}
            onChange={toggleLanguage}
            aria-label={messages.home.langToggleLabel}
          />
          <label htmlFor="lang-toggle" title={messages.home.langToggleLabel}>
            <span className="sr-only">{messages.home.langToggleLabel}</span>
          </label>

          <h1>{messages.home.roleTitle}</h1>
          <h2>{messages.home.subtitle}</h2>

          <ul className="home_socialList">
            <li className="tooltip-wrapper">
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={messages.home.linkedinLabel}
              >
                <AiFillLinkedin className="home-react-icons" aria-hidden="true" />
              </a>
              <span className="custom-tooltip" role="tooltip">
                LinkedIn
              </span>
            </li>

            <li className="tooltip-wrapper">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={messages.home.githubLabel}
              >
                <AiFillGithub className="home-react-icons" aria-hidden="true" />
              </a>
              <span className="custom-tooltip" role="tooltip">
                GitHub
              </span>
            </li>

            <li className="tooltip-wrapper">
              <a
                href={activeCv.href}
                download={activeCv.downloadName}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={messages.home.cvLabel}
              >
                <HiDocumentText className="home-react-icons" aria-hidden="true" />
              </a>
              <span className="custom-tooltip" role="tooltip">
                CV
              </span>
            </li>
          </ul>
        </div>
      </article>
    </section>
  );
};

export default Home;
