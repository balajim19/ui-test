/**
 * FeatureToggle Service
 * 
 * This service provides a clean interface for all LaunchDarkly operations.
 * It abstracts away the complexity and allows components to interact with feature flags
 * by simply passing the flag name.
 */

let ldClientInstance = null;

/**
 * Initialize the LaunchDarkly client instance
 * Called internally when the app boots up
 * @param {object} client - LaunchDarkly client instance
 */
export const initializeFeatureToggle = (client) => {
  ldClientInstance = client;
};

/**
 * Get the current LaunchDarkly client instance
 * @returns {object} LaunchDarkly client
 */
export const getLDClient = () => {
  if (!ldClientInstance) {
    throw new Error('LaunchDarkly client not initialized. Call initializeFeatureToggle first.');
  }
  return ldClientInstance;
};

/**
 * Check if a feature flag is enabled
 * @param {string} flagKey - The feature flag key
 * @param {boolean} defaultValue - Default value if flag doesn't exist (default: false)
 * @returns {boolean} Flag value
 */
export const isFeatureEnabled = (flagKey, defaultValue = false) => {
  try {
    const client = getLDClient();
    return client.variation(flagKey, defaultValue);
  } catch (error) {
    console.error(`Error evaluating flag "${flagKey}":`, error);
    return defaultValue;
  }
};

/**
 * Get the value of a feature flag (supports any type)
 * @param {string} flagKey - The feature flag key
 * @param {*} defaultValue - Default value if flag doesn't exist
 * @returns {*} Flag value
 */
export const getFeatureFlagValue = (flagKey, defaultValue = null) => {
  try {
    const client = getLDClient();
    return client.variation(flagKey, defaultValue);
  } catch (error) {
    console.error(`Error evaluating flag "${flagKey}":`, error);
    return defaultValue;
  }
};

/**
 * Subscribe to flag changes
 * @param {string} flagKey - The feature flag key
 * @param {function} callback - Callback function called when flag changes
 * @returns {function} Unsubscribe function
 */
export const onFeatureFlagChange = (flagKey, callback) => {
  try {
    const client = getLDClient();
    const handler = (value) => {
      callback(value);
    };
    client.on(`change:${flagKey}`, handler);

    // Return unsubscribe function
    return () => {
      client.off(`change:${flagKey}`, handler);
    };
  } catch (error) {
    console.error(`Error subscribing to flag changes for "${flagKey}":`, error);
    return () => {}; // Return no-op unsubscribe
  }
};

/**
 * Hook to use a feature flag in a component
 * Returns [value, isLoading]
 * @param {string} flagKey - The feature flag key
 * @param {*} defaultValue - Default value if flag doesn't exist
 * @returns {Array} [flagValue, isLoading]
 */
export const useFeatureFlag = (flagKey, defaultValue = false) => {
  const [value, setValue] = React.useState(defaultValue);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    try {
      const client = getLDClient();
      
      // Set initial value
      const initialValue = client.variation(flagKey, defaultValue);
      setValue(initialValue);
      setIsLoading(false);

      // Subscribe to changes
      const unsubscribe = onFeatureFlagChange(flagKey, (newValue) => {
        setValue(newValue);
      });

      return unsubscribe;
    } catch (error) {
      console.error(`Error in useFeatureFlag for "${flagKey}":`, error);
      setIsLoading(false);
      return () => {};
    }
  }, [flagKey, defaultValue]);

  return [value, isLoading];
};

// Import React for the hook
import React from 'react';

export default {
  initializeFeatureToggle,
  getLDClient,
  isFeatureEnabled,
  getFeatureFlagValue,
  onFeatureFlagChange,
  useFeatureFlag,
};
