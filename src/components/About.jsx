import React from "react";
import "../styles/components.css";

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Cloud Technology & Information Security Enthusiast</h3>
            <p>
              I'm a passionate BCA graduate specializing in Cloud Technology and
              Information Security. With a strong foundation in cloud computing,
              DevOps practices, and security principles, I'm eager to contribute
              to innovative projects and grow as a technology professional.
            </p>
            <p>
              My academic journey at B.S. Abdur Rahman Crescent Institute of
              Science and Technology has equipped me with both theoretical
              knowledge and practical skills in modern cloud technologies and
              cybersecurity practices.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">2+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Technologies</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Dedicated</span>
              </div>
            </div>
          </div>

          <div className="about-image">
            {/* You can add your photo here */}
            <div
              style={{
                width: "100%",
                height: "400px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "1.2rem",
              }}
            >
              Your Photo Here
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
