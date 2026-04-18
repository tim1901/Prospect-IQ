import React, { useState } from 'react';

export default function ResultsCard({ data }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    if (score >= 40) return '#ef4444';
    return '#6b7280';
  };

  return (
    <div className="results-card">
      <div className="score-section">
        <div className="score-circle" style={{ borderColor: getScoreColor(data.fitScore) }}>
          <span className="score-number">{data.fitScore}</span>
          <span className="score-label">Fit Score</span>
        </div>
        <p className="score-interpretation">{data.fitInterpretation}</p>
      </div>

      <div className="problems-section">
        <h3>Problems Detected</h3>
        {data.problems && data.problems.length > 0 ? (
          <div className="problems-list">
            {data.problems.map((problem, idx) => (
              <div key={idx} className="problem-item">
                <div className="problem-title">{problem.title}</div>
                <div className="problem-description">{problem.description}</div>
                {problem.sources && problem.sources.length > 0 && (
                  <div className="problem-sources">
                    <strong>Sources:</strong>
                    <ul>
                      {problem.sources.map((source, sidx) => (
                        <li key={sidx}>{source}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="confidence">Confidence: {problem.confidence}%</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-problems">No specific problems detected.</p>
        )}
      </div>

      {data.competitorAlert && (
        <div className="alert alert-warning">
          <strong>Competitor Alert:</strong> {data.competitorAlert}
        </div>
      )}

      <div className="outreach-section">
        <h3>Suggested Outreach</h3>
        <div className="outreach-box">
          <p>{data.suggestedOutreach}</p>
          <button
            className="copy-btn"
            onClick={() => copyToClipboard(data.suggestedOutreach)}
          >
            {copied ? '✓ Copied!' : 'Copy to clipboard'}
          </button>
        </div>
      </div>

      <div className="metadata">
        <small>
          Analyzed on {new Date().toLocaleDateString()} • Based on web signals and public data
        </small>
      </div>
    </div>
  );
}
