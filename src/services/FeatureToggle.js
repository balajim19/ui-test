import { asyncWithLDProvider } from 'launchdarkly-react-client-sdk';

/**
 * FeatureToggle Service
 * 
 * This service provides a clean interface for all LaunchDarkly operations.
 * It abstracts away the complexity and allows components to interact with feature flags
 * by simply passing the flag name.
 */

let ldClientInstance = null;

/**
 * Initialize LaunchDarkly React provider by loading client-side config.
 * @returns {Promise<React.ComponentType>} LaunchDarkly provider component
 */
export const initLaunchDarkly = async () => {
  const response = await fetch('/config.json');
  if (!response.ok) {
    throw new Error(`Failed to load config.json: ${response.status}`);
  }

  const config = await response.json();
  const clientSideId = config.launchDarkly.clientSideId;

  return asyncWithLDProvider({
    clientSideID: clientSideId,
    context: {
      kind: 'user',
      key: 'anonymous-user',
      anonymous: true,
    },
    options: {
      bootstrap: 'localStorage',
    },
  });
};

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
export const FT = (flagKey, defaultValue = false) => {
  try {
    const client = getLDClient();
    return client.variation(flagKey, defaultValue);
  } catch (error) {
    console.error(`Error evaluating flag "${flagKey}":`, error);
    return defaultValue;
  }
};

export default {
  initLaunchDarkly,
  initializeFeatureToggle,
  getLDClient,
  FT,
};
