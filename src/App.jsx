import React, { useState } from 'react';
import './App.css';
import AnalysisForm from './components/AnalysisForm';
import ResultsCard from './components/ResultsCard';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (formData) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>ProspectIQ</h1>
        <p>Discover which companies need your services</p>
      </header>

      <main className="main-container">
        <AnalysisForm onSubmit={handleAnalyze} disabled={loading} />
        
        {loading && <LoadingSpinner />}
        {error && <div className="error-message">{error}</div>}
        {results && <ResultsCard data={results} />}
      </main>

      <footer className="footer">
        <p>Built with Claude AI • Netlify Deployment</p>
      </footer>
    </div>
  );
}

export default App;
