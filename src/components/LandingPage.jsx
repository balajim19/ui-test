import React, { useEffect, useState } from 'react';
import { onFeatureFlagChange, isFeatureEnabled } from '../services/FeatureToggle';

const FLAG_KEY = 'wxp-user-level-tnc';

function LandingPage() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Set initial flag value on page load
    const initialValue = isFeatureEnabled(FLAG_KEY, false);
    setShowButton(initialValue);

    // Subscribe to flag changes
    const unsubscribe = onFeatureFlagChange(FLAG_KEY, (value) => {
      setShowButton(value);
    });

    return unsubscribe;
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to the Landing Page</h1>
      <p style={styles.subtext}>
        This page uses LaunchDarkly to control feature visibility.
      </p>

      {showButton ? (
        <button
          style={styles.button}
          onClick={() => alert('Feature button clicked!')}
        >
          Feature Button
        </button>
      ) : (
        <p style={styles.flagOffText}>
          (Feature button is hidden — enable the <strong>"{FLAG_KEY}"</strong> flag in LaunchDarkly to show it)
        </p>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f5f5f5',
  },
  heading: {
    fontSize: '2rem',
    color: '#333',
    marginBottom: '0.5rem',
  },
  subtext: {
    color: '#666',
    marginBottom: '2rem',
  },
  button: {
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    backgroundColor: '#405BFF',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  flagOffText: {
    color: '#999',
    fontStyle: 'italic',
  },
};

export default LandingPage;
