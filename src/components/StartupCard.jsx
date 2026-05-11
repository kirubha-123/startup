import React from 'react';

const StartupCard = ({ startup, isFavorite, onToggleFavorite, onViewDetails }) => {
  return (
    <div className="glass-card h-100 card-hover">
      <div className="d-flex flex-column h-100 p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="badge-custom">{startup.category}</span>
          <button
            onClick={() => onToggleFavorite(startup.id)}
            className="btn btn-sm btn-outline-danger"
            type="button"
          >
            {isFavorite ? 'Favorite' : 'Add Favorite'}
          </button>
        </div>

        <h3 className="h4 fw-bold mb-3">{startup.name}</h3>
        <p className="text-muted mb-4">{startup.description}</p>

        <div className="row g-3 mt-auto mb-4">
          <div className="col-6">
            <div className="small text-muted">Founder</div>
            <div className="fw-semibold text-truncate">{startup.founder}</div>
          </div>
          <div className="col-6">
            <div className="small text-muted">Funding</div>
            <div className="fw-semibold">{startup.funding}</div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-between pt-3 border-top">
          <div>
            <div className="small text-muted">Success Score</div>
            <div className="fw-bold fs-5">{startup.successScore}%</div>
          </div>
          <button className="btn btn-outline-custom btn-sm" onClick={() => onViewDetails(startup)} type="button">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default StartupCard;
