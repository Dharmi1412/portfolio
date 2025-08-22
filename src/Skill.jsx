import React from "react";
import "./App.css";

const skillsData = [
  { name: "HTML/CSS", percent: 85 },
  { name: "JavaScript", percent: 60 },
  { name: "mongo DB", percent: 65 },
  { name: "react js", percent: 70 },
  { name: "EXPRESS.js", percent: 62 },
  { name: "node js", percent: 65 },
];

export default function Skill() {
  return (
    <section className="skills-section" id="skills">
      <h5 className="small-heading">SKILLS</h5>
      <h2 className="main-heading">My Skills</h2>
      <p className="subtext">
        Far far away, behind the word mountains, far from the countries Vokalia
        and Consonantia
      </p>
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div key={index} className="skill-box">
            <div className="circular-progress">
              <svg width="100" height="100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#e5e5e5"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#006d77"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={282.6}
                  strokeDashoffset={(100 - skill.percent) * 2.826}
                  strokeLinecap="round"
                />
              </svg>
              <div className="skill-percent">{skill.percent}%</div>
            </div>
            <h4>{skill.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
