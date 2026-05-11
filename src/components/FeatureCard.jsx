import React from 'react';

const FeatureCard = ({ badge, title, description }) => {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="glass-card p-4 h-100 card-hover text-center text-lg-start">
        <div className="d-inline-flex px-3 py-2 rounded-pill mb-4 bg-info-subtle text-info-emphasis fw-semibold">
          {badge}
        </div>
        <h4 className="fw-bold mb-3 fs-4">{title}</h4>
        <p className="text-muted mb-0">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;

