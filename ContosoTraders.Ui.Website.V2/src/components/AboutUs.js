import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <section className="about-us">
      <div className="container">
        <h2 className="text-center">About Us</h2>
        <p>
          Contoso Traders is a fictional e-commerce company built to demonstrate
          modern DevSecOps practices. Our platform showcases a React front-end,
          .NET back-end, and a suite of microservices deployed on Azure.
        </p>

        <h4>Our Mission</h4>
        <p>
          We strive to deliver a secure, scalable, and high-performance online
          shopping experience while championing best practices in continuous
          integration, continuous deployment, and application security.
        </p>

        <h4>What We Do</h4>
        <ul>
          <li>Build modern cloud-native applications on Azure.</li>
          <li>
            Implement end-to-end CI/CD pipelines using GitHub Actions.
          </li>
          <li>
            Leverage GitHub Advanced Security for code scanning and dependency
            management.
          </li>
          <li>
            Monitor application health with Azure Monitor and Application
            Insights.
          </li>
        </ul>

        <h4>Our Team</h4>
        <div className="row">
          <div className="col-md-4">
            <div className="team-card">
              <h5>Engineering</h5>
              <p>
                Our engineers build and maintain the Contoso Traders platform
                with a focus on reliability and performance.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="team-card">
              <h5>Security</h5>
              <p>
                The security team ensures every release meets the highest
                standards through automated scanning and reviews.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="team-card">
              <h5>Operations</h5>
              <p>
                Our ops team keeps the platform running smoothly with proactive
                monitoring and incident response.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
