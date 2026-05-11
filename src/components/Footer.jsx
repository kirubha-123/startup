import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-shell py-5 mt-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="brand-pill">
                SV
              </div>
              <h3 className="fw-bold mb-0">StartupVerse</h3>
            </div>
            <p className="mb-3">
              The world's premier platform for discovering, analyzing, and launching the next generation of global startup innovations.
            </p>
            <div className="d-flex gap-2 mt-4">
              <span className="badge text-bg-light">Community</span>
              <span className="badge text-bg-light">Insights</span>
              <span className="badge text-bg-light">Growth</span>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-4 ms-auto">
            <h5 className="fw-bold mb-4">Platform</h5>
            <ul className="list-unstyled">
              <li className="mb-3"><Link to="/explore">Explore Ideas</Link></li>
              <li className="mb-3"><Link to="/analyzer">Idea Analyzer</Link></li>
              <li className="mb-3"><Link to="/submit">Submit Concept</Link></li>
              <li className="mb-3"><Link to="/about">How It Works</Link></li>
            </ul>
          </div>
          
          <div className="col-lg-2 col-md-4">
            <h5 className="fw-bold mb-4">Company</h5>
            <ul className="list-unstyled">
              <li className="mb-3"><Link to="/about">About Us</Link></li>
              <li className="mb-3"><a href="#">Careers</a></li>
              <li className="mb-3"><a href="#">Contact</a></li>
              <li className="mb-3"><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-4">
            <h5 className="fw-bold mb-4">Intelligence</h5>
            <p className="small mb-4">Subscribe to get deep-dive market insights delivered to your inbox.</p>
            <div className="newsletter-box position-relative">
              <input 
                type="email" 
                className="form-control form-control-custom py-3 fs-6" 
                placeholder="founder@startup.com" 
              />
              <button className="btn btn-primary-custom position-absolute top-50 end-0 translate-middle-y me-1 py-2 px-3" style={{ fontSize: '0.8rem' }} type="button">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <hr className="my-5 border-light border-opacity-25" />
        
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small fw-medium">
          <div>© {new Date().getFullYear()} StartupVerse. All Rights Reserved.</div>
          <div className="d-flex gap-4">
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
            <a href="#">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

