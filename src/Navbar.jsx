import React, { useState } from "react";
import "./App.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        DHARMI<span className="dot">.</span>
      </div>
      <div
        className={`nav-links${isOpen ? " open" : ""}`}
        aria-hidden={!isOpen && window.innerWidth <= 768}
      >
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#projects">PROJECTS</a>
      </div>
      <div className="menu-toggle" onClick={toggleMenu}>
        <div className={`bar${isOpen ? " open" : ""}`}></div>
        <div className={`bar${isOpen ? " open" : ""}`}></div>
        <div className={`bar${isOpen ? " open" : ""}`}></div>
      </div>
    </nav>
  );
}
