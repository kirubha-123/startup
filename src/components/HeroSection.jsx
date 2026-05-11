import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="py-5">
      <div className="container py-lg-4">
        <div className="hero-shell">
          <div className="row align-items-center g-4">
            <div className="col-lg-6 text-center text-lg-start">
              <span className="hero-kicker mb-3">Empowering 2026 Visionaries</span>
              <h1 className="display-4 fw-bold mb-3">
                Turn Your <span className="text-gradient">Ideas</span> Into The Next{' '}
                <span className="text-gradient">Global Startup</span>
              </h1>
              <p className="fs-5 text-muted mb-4 pe-lg-4">
                Discover, analyze, and showcase startup concepts through a clean,
                browser-first experience built for founders.
              </p>
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                <Link to="/explore" className="btn btn-primary-custom">
                  Explore Ideas
                </Link>
                <Link to="/analyzer" className="btn btn-outline-custom">
                  Analyze Idea
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="glass-card p-4 h-100">
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div>
                    <h4 className="fw-bold mb-1">Live Intelligence</h4>
                    <span className="text-muted small">Global market pulse</span>
                  </div>
                  <span className="score-pill">+24.8% weekly</span>
                </div>

                <div className="hero-grid">
                  {[
                    { label: 'Innovation Index', value: 85 },
                    { label: 'Market Readiness', value: 62 },
                    { label: 'Growth Velocity', value: 94 }
                  ].map((stat) => (
                    <div key={stat.label} className="metric-card">
                      <p className="text-muted small mb-2">{stat.label}</p>
                      <h4 className="mb-3 fw-bold">{stat.value}%</h4>
                      <div
                        className="progress"
                        role="progressbar"
                        aria-label={stat.label}
                        aria-valuenow={stat.value}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        style={{ height: '0.5rem' }}
                      >
                        <div className="progress-bar bg-info" style={{ width: `${stat.value}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-muted small">
                  5,000+ founders onboard and actively sharing ideas.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
