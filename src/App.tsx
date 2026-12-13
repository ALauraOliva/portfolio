import React, { useRef } from "react";
import Nav from "./components/Nav";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Project from "./components/Project";
import OtherProjects from "./components/OtherProjects";
import Contact from "./components/Contact";
import { projectsData } from "./data/portfolioData";
import { useActiveSection } from "./hooks/useActiveSection";

const App: React.FC = () => {
  const scrollerRef = useRef<HTMLElement | null>(null);
  const colorLinks = useActiveSection(scrollerRef);

  return (
    <main id="scroller" ref={scrollerRef} className="app_main">
      <Nav colorLinks={colorLinks} />
      <Home />
      <About />
      <Projects />
      {projectsData.map((project) => (
        <Project key={project.id} project={project} />
      ))}
      <OtherProjects />
      <Contact />
    </main>
  );
};

export default App;
