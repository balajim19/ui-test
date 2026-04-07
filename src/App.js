import React, { useState, useEffect } from 'react';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { initializeFeatureToggle, initLaunchDarkly } from './services/FeatureToggle';
import LandingPage from './components/LandingPage';

function App() {
  const [LDProvider, setLDProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initializeProvider = async () => {
      try {
        const Provider = await initLaunchDarkly();
        setLDProvider(() => Provider);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    initializeProvider();
  }, []);

  if (loading) {
    return (
      <div style={styles.centered}>
        <p>Initializing feature flags...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.centered}>
        <p style={{ color: 'red' }}>Error: {error}</p>
      </div>
    );
  }

  return (
    <LDProvider>
      <AppContent />
    </LDProvider>
  );
}

/**
 * Inner component that has access to LDClient via hook
 * Initializes the FeatureToggle service on mount
 */
function AppContent() {
  const ldClient = useLDClient();

  useEffect(() => {
    if (ldClient) {
      initializeFeatureToggle(ldClient);
    }
  }, [ldClient]);

  return <LandingPage />;
}

const styles = {
  centered: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
};

export default App;
