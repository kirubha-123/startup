import React, { useState } from 'react';
import { addStartup } from '../data/startups';

const SubmitStartup = () => {
  const [formData, setFormData] = useState({
    name: '',
    founder: '',
    category: 'AI',
    description: '',
    funding: 'Pre-seed',
    targetAudience: '',
    email: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const categories = ['AI', 'Agriculture', 'Health', 'Education', 'Finance', 'E-Commerce'];

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      addStartup(formData);
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <div className="container py-5 text-center">
        <div className="glass-card p-5 mx-auto" style={{ maxWidth: '620px' }}>
          <h2 className="fw-bold mb-3">Submission Successful</h2>
          <p className="text-muted mb-4">
            Your startup idea has been stored locally and will now appear in the Explore page.
          </p>
          <button className="btn btn-primary-custom" onClick={() => setSubmitted(false)} type="button">
            Submit Another Idea
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-5">
            <h1 className="fw-bold display-5">
              Launch Your <span className="text-gradient">Vision</span>
            </h1>
            <p className="text-muted">Fill the form to publish your startup concept locally in this app.</p>
          </div>

          <div className="glass-card p-4 p-md-5">
            <form onSubmit={handleSubmit}>
              <div className="row g-4">
                <div className="col-md-6">
                  <label htmlFor="name" className="form-label">Startup Name</label>
                  <input id="name" type="text" name="name" className="form-control form-control-custom" required placeholder="e.g. EcoSphere" onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label htmlFor="founder" className="form-label">Founder Name</label>
                  <input id="founder" type="text" name="founder" className="form-control form-control-custom" required placeholder="John Doe" onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label htmlFor="category" className="form-label">Category</label>
                  <select id="category" name="category" className="form-select form-control-custom" onChange={handleChange}>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label htmlFor="funding" className="form-label">Funding Stage</label>
                  <select id="funding" name="funding" className="form-select form-control-custom" onChange={handleChange}>
                    <option value="Pre-seed">Pre-seed</option>
                    <option value="Seed">Seed</option>
                    <option value="Series A">Series A</option>
                    <option value="Series B+">Series B+</option>
                    <option value="Bootstrapped">Bootstrapped</option>
                  </select>
                </div>
                <div className="col-12">
                  <label htmlFor="description" className="form-label">Description</label>
                  <textarea id="description" name="description" className="form-control form-control-custom" rows="4" required placeholder="What problem are you solving and how?" onChange={handleChange}></textarea>
                </div>
                <div className="col-md-6">
                  <label htmlFor="targetAudience" className="form-label">Target Audience</label>
                  <input id="targetAudience" type="text" name="targetAudience" className="form-control form-control-custom" required placeholder="e.g. Small businesses" onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">Contact Email</label>
                  <input id="email" type="email" name="email" className="form-control form-control-custom" required placeholder="hello@startup.com" onChange={handleChange} />
                </div>
                <div className="col-12">
                  <div className="alert alert-info mb-0" role="alert">
                    This project runs without a backend. Submission data is stored in your browser localStorage.
                  </div>
                </div>
                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-primary-custom px-4" disabled={loading}>
                    {loading ? 'Saving...' : 'Submit Concept'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitStartup;
