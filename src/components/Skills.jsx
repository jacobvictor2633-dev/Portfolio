import React from "react";
import "../styles/components.css";

const Skills = () => {
  const skillsData = {
    technical: [
      "AWS Cloud Services",
      "Linux Administration",
      "DevOps Practices",
      "Git & GitHub",
      "Python Programming",
      "MS Excel",
      "MS PowerPoint",
    ],
    professional: [
      "Analytical Skills",
      "Communication Skills",
      "Problem Solving",
      "Team Collaboration",
      "Continuous Learning",
    ],
    hobbies: ["Movies", "Travel", "Sports", "Music", "Dance"],
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills & Interests</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Technical Skills</h3>
            <ul className="skill-list">
              {skillsData.technical.map((skill, index) => (
                <li key={index} className="skill-item">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="skill-category">
            <h3>Professional Skills</h3>
            <ul className="skill-list">
              {skillsData.professional.map((skill, index) => (
                <li key={index} className="skill-item">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="skill-category">
            <h3>Hobbies & Interests</h3>
            <ul className="skill-list">
              {skillsData.hobbies.map((hobby, index) => (
                <li key={index} className="skill-item">
                  {hobby}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
