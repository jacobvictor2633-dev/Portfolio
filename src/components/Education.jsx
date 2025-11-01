import React from "react";
import "../styles/components.css";

const Education = () => {
  const educationData = [
    {
      year: "2024-2026",
      degree: "MCA",
      school: "Vellore Institute of Technology, Vellore",
      grade: "CGPA: 7.5",
    },
    {
      year: "2020-2023",
      degree: "BCA (Cloud Technology And Information Security)",
      school:
        "B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai",
      grade: "CGPA: 7.25",
    },

    {
      year: "2020-2021",
      degree: "Higher Secondary Education",
      school: "Zion Matriculation Higher Secondary School, Chennai",
      grade: "Percentage: 57.5%",
    },
    {
      year: "2018-2019",
      degree: "Secondary Education",
      school: "Sri Seshadri Matriculation Higher Secondary School, Chennai",
      grade: "Percentage: 79.8%",
    },
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-timeline">
          {educationData.map((edu, index) => (
            <div key={index} className="education-item">
              <div className="education-year">{edu.year}</div>
              <h3 className="education-degree">{edu.degree}</h3>
              <div className="education-school">{edu.school}</div>
              <div className="education-grade">{edu.grade}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
