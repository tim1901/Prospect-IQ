import React, { useState } from 'react';

export default function AnalysisForm({ onSubmit, disabled }) {
  const [service, setService] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!service.trim() || !company.trim()) {
      alert('Please fill in both fields');
      return;
    }
    onSubmit({ service, company, industry });
  };

  return (
    <form className="analysis-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="service">What service do you provide?</label>
        <textarea
          id="service"
          placeholder="E.g., I build AI agents for B2B SaaS companies to automate customer support"
          value={service}
          onChange={(e) => setService(e.target.value)}
          disabled={disabled}
          rows="3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="company">Company to analyze</label>
        <input
          id="company"
          type="text"
          placeholder="E.g., Notion, Slack, Stripe"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          disabled={disabled}
        />
      </div>

      <div className="form-group">
        <label htmlFor="industry">Industry (optional)</label>
        <input
          id="industry"
          type="text"
          placeholder="E.g., SaaS, Fintech, Healthcare"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          disabled={disabled}
        />
      </div>

      <button type="submit" disabled={disabled} className="submit-btn">
        {disabled ? 'Analyzing...' : 'Analyze Company'}
      </button>
    </form>
  );
}
