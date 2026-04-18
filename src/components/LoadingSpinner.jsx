import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Analyzing company signals...</p>
      <p className="loading-subtext">Scanning web data, social media, and job postings</p>
    </div>
  );
}
