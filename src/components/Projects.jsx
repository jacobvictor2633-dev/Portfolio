import React from "react";
import "../styles/components.css";

const Projects = () => {
  const projectsData = [
    {
      title: "Cloud Anomaly Dashboard",
      description:
        "A comprehensive dashboard for monitoring and detecting anomalies in cloud infrastructure. Provides real-time insights and alerts for cloud resource usage and security threats.",
      technologies: ["AWS", "Python", "React", "DevOps", "CloudWatch"],
      githubLink:
        "https://github.com/jacobvictor2633-dev/cloud-anomaly-dashboard",
      demoLink:
        "https://cloud-anomaly-dashboard-6jcr9qmlvtkusfd8svugva.streamlit.app/",
      icon: "📊",
    },
    {
      title: "Telegram Bot for Admission Process",
      description:
        "An automated Telegram bot designed to streamline the admission process. Built with Python for data collection and processing, providing an efficient solution for educational institutions.",
      technologies: ["Python", "Telegram API", "Data Collection", "Automation"],
      githubLink:
        "https://github.com/jacobvictor2633-dev/Telegram-Bot-or-Admission-Process",
      icon: "🤖",
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">{project.icon}</div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.githubLink}
                    className="btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  <a href={project.demoLink} className="btn btn-outline">
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
