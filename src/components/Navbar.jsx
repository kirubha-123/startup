import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ favoritesCount }) => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-3" to="/">
          <div className="brand-pill">
            SV
          </div>
          <span className="brand-text fs-4">
            Startup<span className="text-gradient">Verse</span>
          </span>
        </Link>
        
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-2 mt-3 mt-lg-0">
            {[
              { path: '/', label: 'Home' },
              { path: '/explore', label: 'Explore' },
              { path: '/analyzer', label: 'Analyzer' },
              { path: '/submit', label: 'Submit Idea' },
              { path: '/about', label: 'About' }
            ].map((link) => (
              <li className="nav-item" key={link.path}>
                <Link 
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''} fs-6`} 
                  to={link.path}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="nav-item ms-lg-3">
              <Link to="/explore?showFavorites=true" className="btn btn-outline-custom d-flex align-items-center gap-2 px-3">
                Favorites <span className="badge text-bg-light">{favoritesCount}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

