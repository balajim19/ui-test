import React, { useEffect, useState } from 'react';
import { FT } from '../services/FeatureToggle';

function LandingPage() {
  const [showFeatureButton, setShowFeatureButton] = useState(false);
  const [showRemoveButton, setShowRemoveButton] = useState(false);

  useEffect(() => {
    // One-time flag evaluation on page load.
    const initialFeatureButtonValue = FT('wxp-user-level-tnc');
    setShowFeatureButton(initialFeatureButtonValue);
    
    const initialRemoveButtonValue = FT('partner-user-level-tnc');
    setShowRemoveButton(initialRemoveButtonValue);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to the Landing Page</h1>
      <p style={styles.subtext}>
        This page uses LaunchDarkly to control feature visibility.
      </p>

      {showFeatureButton && 
        <button
          id='feature-button'
          style={styles.button}
          onClick={() => alert('Feature button clicked!')}
        >
          User Level T&C
        </button>
      }
      {showRemoveButton && 
        <button
          id='remove-button'
          style={styles.button}
          onClick={() => alert('Remove button clicked!')}
        >
          Partner Level T&C
        </button>
      }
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
