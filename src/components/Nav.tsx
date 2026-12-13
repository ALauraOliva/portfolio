import React, { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { RiCloseLine } from "react-icons/ri";
import { useLang } from "../hooks/useLang";
import { profileData } from "../data/portfolioData";

interface NavProps {
  colorLinks: string;
}

const Nav: React.FC<NavProps> = ({ colorLinks }) => {
  const [isNavVisible, setIsNavVisible] = useState(false);
  const { messages } = useLang();

  const openNav = () => setIsNavVisible(true);
  const closeNav = () => setIsNavVisible(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isNavVisible) {
        setIsNavVisible(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isNavVisible]);

  const linkColor = isNavVisible ? "#0c3a4d" : colorLinks;

  const navLinks = [
    { href: "#home", label: messages.nav.home },
    { href: "#about", label: messages.nav.about },
    { href: "#projects", label: messages.nav.projects },
    { href: "#contact", label: messages.nav.contact },
  ];

  return (
    <nav className="nav_cont_global" aria-label="Main navigation">
      <a
        href="#home"
        className="nav_logo"
        style={{ color: colorLinks }}
        aria-label={profileData.name}
      >
        {profileData.logo}
      </a>

      <button
        type="button"
        className="nav_burguerButtonOpen"
        id="open"
        onClick={openNav}
        aria-label={messages.nav.openMenu}
        aria-expanded={isNavVisible}
        aria-controls="nav-drawer"
      >
        <RxHamburgerMenu size={25} color={colorLinks} aria-hidden="true" />
      </button>

      <aside
        id="nav-drawer"
        className={`navCont ${
          isNavVisible ? "navCont_visible" : "navCont_hidden"
        } ${linkColor === "#0c3a4d" ? "navContBackColor" : ""}`}
      >
        <button
          type="button"
          className="nav_burguerButtonClose"
          id="close"
          onClick={closeNav}
          aria-label={messages.nav.closeMenu}
        >
          <RiCloseLine className="close_icon" color={linkColor} aria-hidden="true" />
        </button>

        <ul className="nav">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                style={{ color: linkColor }}
                onClick={closeNav}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </nav>
  );
};

export default Nav;
