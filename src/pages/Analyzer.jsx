import React, { useState } from 'react';
import AnalyzerCard from '../components/AnalyzerCard';

const Analyzer = () => {
  const [idea, setIdea] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = (event) => {
    event.preventDefault();
    if (!idea.trim()) {
      return;
    }

    setAnalyzing(true);
    setResults(null);

    setTimeout(() => {
      setAnalyzing(false);
      setResults({
        innovation: Math.floor(Math.random() * 30) + 65,
        marketDemand: Math.floor(Math.random() * 30) + 60,
        competition: Math.floor(Math.random() * 40) + 40,
        revenuePotential: Math.floor(Math.random() * 30) + 70,
        growthProbability: Math.floor(Math.random() * 25) + 65,
        investorInterest: Math.floor(Math.random() * 30) + 60
      });
    }, 1200);
  };

  return (
    <div className="container py-5 mt-3">
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5 mb-3">
          Startup <span className="text-gradient">Analyzer</span>
        </h1>
        <p className="text-muted mx-auto" style={{ maxWidth: '620px' }}>
          Enter your idea and get a quick simulated score breakdown to estimate traction potential.
        </p>
      </div>

      <div className="row justify-content-center mb-5">
        <div className="col-lg-10">
          <div className="glass-card p-4">
            <form onSubmit={handleAnalyze} className="d-flex flex-column flex-md-row gap-3">
              <input
                type="text"
                className="form-control form-control-custom flex-grow-1"
                placeholder="Describe your startup idea in one or two sentences"
                value={idea}
                onChange={(event) => setIdea(event.target.value)}
              />
              <button type="submit" className="btn btn-primary-custom px-4" disabled={analyzing}>
                {analyzing ? 'Analyzing...' : 'Analyze Idea'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {analyzing && (
        <div className="text-center py-5">
          <div className="spinner-border text-info" role="status"></div>
          <p className="mt-3 text-muted mb-0">Calculating market and growth indicators...</p>
        </div>
      )}

      {results && !analyzing && (
        <div className="analysis-results">
          <div className="row g-4">
            {[
              { title: 'Innovation Score', score: results.innovation, barClass: 'bg-primary', marker: 'I' },
              { title: 'Market Demand', score: results.marketDemand, barClass: 'bg-success', marker: 'M' },
              { title: 'Competition Level', score: results.competition, barClass: 'bg-warning', marker: 'C' },
              { title: 'Revenue Potential', score: results.revenuePotential, barClass: 'bg-info', marker: 'R' },
              { title: 'Growth Probability', score: results.growthProbability, barClass: 'bg-secondary', marker: 'G' },
              { title: 'Investor Interest', score: results.investorInterest, barClass: 'bg-danger', marker: 'V' }
            ].map((card) => (
              <div key={card.title} className="col-lg-4 col-md-6">
                <AnalyzerCard {...card} />
              </div>
            ))}
          </div>

          <div className="mt-4 glass-card p-4">
            <h3 className="fw-bold mb-3">Recommendation</h3>
            <p className="mb-0 text-muted">
              Your idea has a strong score profile. Focus first on customer interviews,
              then convert the strongest pain point into a clear product positioning statement.
            </p>
          </div>
        </div>
      )}

      {!results && !analyzing && (
        <div className="text-center py-4">
          <h2 className="h4 fw-bold">Ready to test your concept?</h2>
          <p className="text-muted mb-0">Type your idea above and run a quick analysis.</p>
        </div>
      )}
    </div>
  );
};

export default Analyzer;
