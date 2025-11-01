import React from "react";
import "../styles/components.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-about">
            <div className="footer-logo">Jacob Victor</div>
            <p>
              Aspiring Junior Associate specializing in Cloud Technology and
              Information Security. Passionate about building innovative
              solutions and growing in the tech industry.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-social">
            <h4>Connect With Me</h4>
            <div className="social-links">
              <a
                href="http://www.linkedin.com/in/jacob-victor-a87645297"
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                in
              </a>
              <a
                href="https://github.com/jacobvictor2633-dev"
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                gh
              </a>
              <a
                href="mailto:jacobvictor2633@gmail.com"
                className="social-link"
              >
                ✉️
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Jacob Victor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
