import { RefObject, useEffect, useState } from "react";

const LIGHT_SECTIONS = new Set(["home", "projects", "OtherProjects"]);

export function useActiveSection(scrollerRef: RefObject<HTMLElement | null>): string {
  const [navColor, setNavColor] = useState<string>("#f2e8d5");

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const sections = Array.from(scroller.querySelectorAll<HTMLElement>("section[id]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (!visibleEntry) return;

        const id = visibleEntry.target.id;
        if (LIGHT_SECTIONS.has(id) || visibleEntry.target.classList.contains("project_section")) {
          setNavColor("#f2e8d5");
        } else {
          setNavColor("#0c3a4d");
        }
      },
      {
        root: scroller,
        threshold: 0.45,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [scrollerRef]);

  return navColor;
}
