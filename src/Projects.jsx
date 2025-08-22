import React from "react";
import gev from './assets/gev.png'
import indi from './assets/indi.png'

import "./App.css";

const projectList = [
  {
    name: "indiguide",
    img: indi,
    path: "https://tradeservices.vercel.app/"
  },
  {
    name: "EVera",
    img: gev,
    path: "https://evera-beta.vercel.app/"
  }
];

export default function Projects() {
  return (
    <section className="projects-container" id="projects">
      <div className="projects-header">
        <p className="subheading">ACCOMPLISHMENTS</p>
        <h2 className="main-heading">Our Projects</h2>
        <p className="description">
          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
        </p>
      </div>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <a href={project.path} key={index} className="project-card">
            <img src={project.img} alt={project.name} className="project-image" />
            <div className="overlay">
              <span>{project.name}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
