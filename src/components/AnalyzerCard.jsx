import React from 'react';

const AnalyzerCard = ({ title, score, barClass, marker }) => {
  return (
    <div className="glass-card p-4 h-100 card-hover">
      <div className="d-flex align-items-center mb-4">
        <div className="p-2 rounded-3 me-3 bg-info-subtle text-info-emphasis fw-bold" style={{ minWidth: '2.25rem', textAlign: 'center' }}>
          {marker}
        </div>
        <h6 className="mb-0 fw-bold fs-5">{title}</h6>
      </div>
      
      <div className="d-flex align-items-end justify-content-between mb-3">
        <h2 className="mb-0 fw-bold">{score}<span className="fs-5 opacity-50">%</span></h2>
        <span className="text-muted small fw-medium">Industry Avg: 65%</span>
      </div>

      <div className="progress" style={{ height: '0.65rem' }}>
        <div className={`progress-bar ${barClass}`} style={{ width: `${score}%` }}></div>
      </div>
    </div>
  );
};

export default AnalyzerCard;

