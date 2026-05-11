import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import StartupCard from '../components/StartupCard';
import { getStartups } from '../data/startups';

const Explore = ({ favorites, toggleFavorite }) => {
  const location = useLocation();
  const showFavoritesOnly = new URLSearchParams(location.search).get('showFavorites') === 'true';
  const [startups, setStartups] = useState([]);
  const [filteredStartups, setFilteredStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedStartup, setSelectedStartup] = useState(null);

  const categories = ['All', 'AI', 'Agriculture', 'Health', 'Education', 'Finance', 'E-Commerce'];

  useEffect(() => {
    const timer = setTimeout(() => {
      const list = getStartups();
      setStartups(list);
      setFilteredStartups(list);
      setLoading(false);
    }, 250);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const results = startups.filter((startup) => {
      const query = searchTerm.toLowerCase();
      const matchesSearch =
        startup.name.toLowerCase().includes(query) ||
        startup.description.toLowerCase().includes(query) ||
        startup.founder.toLowerCase().includes(query);
      const matchesCategory = category === 'All' || startup.category === category;
      const isFavorite = favorites.includes(startup.id);
      return matchesSearch && matchesCategory && (!showFavoritesOnly || isFavorite);
    });

    setFilteredStartups(results);
  }, [searchTerm, category, startups, showFavoritesOnly, favorites]);

  const closeDetails = () => setSelectedStartup(null);

  return (
    <div className="container py-5 mt-3">
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5 mb-3">
          {showFavoritesOnly ? (
            <>
              Your <span className="text-gradient">Favorites</span>
            </>
          ) : (
            <>
              Explore <span className="text-gradient">Innovations</span>
            </>
          )}
        </h1>
        <p className="text-muted fs-5 mx-auto" style={{ maxWidth: '680px' }}>
          {showFavoritesOnly
            ? 'Your saved startup ideas. Remove any by clicking the Favorite button.'
            : 'Search real startup concepts, filter by category, and save favorites while you compare opportunities.'}
        </p>
      </div>

      <div className="glass-card p-4 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-lg-8">
            <input
              type="text"
              className="form-control form-control-custom"
              placeholder="Search by name, founder, or keyword"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
          <div className="col-lg-4">
            <select
              className="form-select form-control-custom"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          {showFavoritesOnly && (
            <div className="col-lg-12">
              <a href="/explore" className="btn btn-sm btn-outline-secondary">
                View All Startups
              </a>
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-info" role="status"></div>
          <p className="mt-3 text-muted">Loading startups...</p>
        </div>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0 fw-bold">{filteredStartups.length} startups found</h4>
            <span className="badge-custom">Category: {category}</span>
          </div>

          <div className="row g-4">
            {filteredStartups.length > 0 ? (
              filteredStartups.map((startup) => (
                <div key={startup.id} className="col-lg-4 col-md-6">
                  <StartupCard
                    startup={startup}
                    isFavorite={favorites.includes(startup.id)}
                    onToggleFavorite={toggleFavorite}
                    onViewDetails={setSelectedStartup}
                  />
                </div>
              ))
            ) : (
              <div className="col-12">
                <div className="glass-card p-5 text-center">
                  <h2 className="h3 fw-bold mb-2">No startups match your filters</h2>
                  <p className="text-muted mb-4">
                    Try a broader keyword or reset the category to view all ideas.
                  </p>
                  <button
                    className="btn btn-primary-custom"
                    onClick={() => {
                      setSearchTerm('');
                      setCategory('All');
                    }}
                    type="button"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {selectedStartup && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true" onClick={closeDetails}>
          <div className="modal-dialog modal-dialog-centered modal-lg" role="document" onClick={(event) => event.stopPropagation()}>
            <div className="modal-content glass-card border-0">
              <div className="modal-header border-0 pb-0">
                <div>
                  <span className="badge-custom mb-2 d-inline-block">{selectedStartup.category}</span>
                  <h2 className="h3 fw-bold mb-0">{selectedStartup.name}</h2>
                </div>
                <button type="button" className="btn-close" aria-label="Close" onClick={closeDetails}></button>
              </div>
              <div className="modal-body pt-3">
                <p className="text-muted mb-4">{selectedStartup.description}</p>

                <div className="row g-4 mb-4">
                  <div className="col-md-4">
                    <div className="small text-muted">Founder</div>
                    <div className="fw-semibold">{selectedStartup.founder}</div>
                  </div>
                  <div className="col-md-4">
                    <div className="small text-muted">Funding</div>
                    <div className="fw-semibold">{selectedStartup.funding}</div>
                  </div>
                  <div className="col-md-4">
                    <div className="small text-muted">Success Score</div>
                    <div className="fw-semibold">{selectedStartup.successScore}%</div>
                  </div>
                </div>

                <div className="glass-card p-4 mb-3">
                  <h3 className="h5 fw-bold mb-3">Uploaded By</h3>
                  {selectedStartup.uploadedBy ? (
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="small text-muted">Name</div>
                        <div className="fw-semibold">{selectedStartup.uploadedBy.name}</div>
                      </div>
                      <div className="col-md-6">
                        <div className="small text-muted">Email</div>
                        <div className="fw-semibold">{selectedStartup.uploadedBy.email}</div>
                      </div>
                      <div className="col-12">
                        <div className="small text-muted">Target Audience</div>
                        <div className="fw-semibold">{selectedStartup.uploadedBy.targetAudience}</div>
                      </div>
                      <div className="col-12">
                        <div className="small text-muted">Submitted On</div>
                        <div className="fw-semibold">{new Date(selectedStartup.uploadedBy.createdAt).toLocaleString()}</div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-muted mb-0">This startup was seeded in the app, so uploader details are not available.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;
