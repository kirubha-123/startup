import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import StartupCard from '../components/StartupCard';
import { getTrendingStartups } from '../data/startups';

const Home = ({ favorites = [], toggleFavorite = () => {} }) => {
  const [trendingStartups, setTrendingStartups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTrendingStartups(getTrendingStartups());
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pb-5">
      <HeroSection />

      <section className="py-5 mt-4">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title mb-3">
              Why Choose <span className="text-gradient">StartupVerse</span>?
            </h2>
            <p className="text-muted fs-5 mx-auto" style={{ maxWidth: '680px' }}>
              A practical place for founders to discover ideas, test assumptions,
              and get clear visibility before going to market.
            </p>
          </div>

          <div className="row g-4">
            <FeatureCard
              badge="Reach"
              title="Global Exposure"
              description="Show your startup concept to founders, collaborators, and early supporters across regions."
            />
            <FeatureCard
              badge="Clarity"
              title="Structured Validation"
              description="Use simple scoring and focused questions to understand strengths, gaps, and next actions."
            />
            <FeatureCard
              badge="Speed"
              title="Fast Feedback"
              description="Prototype your positioning quickly and refine your idea with clear, data-backed direction."
            />
          </div>
        </div>
      </section>

      <section className="py-5 my-4">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-3">
            <div className="text-center text-md-start">
              <h2 className="fw-bold display-6 mb-1">
                Trending <span className="text-gradient">Concepts</span>
              </h2>
              <p className="text-muted mb-0">Top ideas currently getting founder attention.</p>
            </div>
            <Link to="/explore" className="btn btn-outline-custom">
              Explore All Startups
            </Link>
          </div>

          <div className="row g-4">
            {loading ? (
              <div className="col-12 text-center py-5">
                <div className="spinner-border text-info" role="status"></div>
              </div>
            ) : (
              trendingStartups.map((startup) => (
                <div key={startup.id} className="col-lg-4 col-md-6">
                  <StartupCard startup={startup} isFavorite={favorites.includes(startup.id)} onToggleFavorite={toggleFavorite} />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="glass-card p-4 p-md-5">
            <div className="row g-4 text-center">
              <div className="col-md-3">
                <h3 className="fw-bold text-gradient mb-1">500+</h3>
                <p className="small text-uppercase fw-semibold mb-0">Startups Listed</p>
              </div>
              <div className="col-md-3">
                <h3 className="fw-bold text-gradient mb-1">$120M</h3>
                <p className="small text-uppercase fw-semibold mb-0">Tracked Funding</p>
              </div>
              <div className="col-md-3">
                <h3 className="fw-bold text-gradient mb-1">15K+</h3>
                <p className="small text-uppercase fw-semibold mb-0">Founders Active</p>
              </div>
              <div className="col-md-3">
                <h3 className="fw-bold text-gradient mb-1">45+</h3>
                <p className="small text-uppercase fw-semibold mb-0">Countries Reached</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
