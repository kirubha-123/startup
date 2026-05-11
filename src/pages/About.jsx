import React from 'react';

const About = () => {
  const technologies = [
    { name: 'HTML5', desc: 'Semantic structure for every page' },
    { name: 'CSS3', desc: 'Custom design system and responsive layout' },
    { name: 'JavaScript', desc: 'Client-side logic and interactions' },
    { name: 'React', desc: 'Reusable components and routing' },
    { name: 'Bootstrap 5', desc: 'Responsive grid and UI utilities' }
  ];

  return (
    <div className="container py-5 mt-3">
      <div className="row g-5 align-items-center mb-5">
        <div className="col-lg-6">
          <h1 className="fw-bold display-5 mb-4">
            About <span className="text-gradient">StartupVerse</span>
          </h1>
          <p className="lead text-muted mb-4">
            StartupVerse is a frontend-only product showcase built for founders who want
            to organize, present, and evaluate startup concepts quickly.
          </p>
          <div className="glass-card p-4">
            <h5 className="fw-bold mb-3">Platform Pillars</h5>
            <ul className="mb-0">
              <li>Startup discovery and idea comparison</li>
              <li>Simple browser-based submission flow</li>
              <li>Interactive analysis simulation</li>
              <li>Mobile and desktop responsive experience</li>
            </ul>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="row g-3">
            {technologies.map((tech) => (
              <div key={tech.name} className="col-md-6">
                <div className="glass-card h-100 p-4 card-hover">
                  <h6 className="fw-bold mb-2">{tech.name}</h6>
                  <p className="text-muted small mb-0">{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-3">
        <div className="glass-card p-4 p-md-5 text-center">
          <h2 className="fw-bold mb-3">Architecture</h2>
          <p className="text-muted mb-0 mx-auto" style={{ maxWidth: '760px' }}>
            This application intentionally uses only HTML, CSS, JavaScript, React, and Bootstrap.
            Data persistence for submissions and favorites is handled in browser localStorage,
            so no Node.js server is required.
          </p>
        </div>
      </section>
      
    </div>
  );
};

export default About;
