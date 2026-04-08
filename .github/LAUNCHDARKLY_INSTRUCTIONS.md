# LaunchDarkly Setup and Usage Guide

This repository is a React 18 application that uses the LaunchDarkly React SDK to control UI visibility through a small wrapper service.

## 1. Dependencies

LaunchDarkly is already installed through `launchdarkly-react-client-sdk` in `package.json`.

Install project dependencies with:

```bash
npm install
```

Run the app with:

```bash
npm start
```

## 2. Configuration

The app loads the client-side ID from `public/config.json` at runtime.

```json
{
  "launchDarkly": {
    "clientSideId": "your-client-side-id"
  }
}
```

If this file is missing or invalid, app initialization fails before the main page renders.

## 3. Runtime flow in this repository

The current initialization flow is:

1. `src/index.js` renders `App`.
2. `src/App.js` calls `initLaunchDarkly()` inside `useEffect`.
3. `src/services/FeatureToggle.js` fetches `/config.json` and creates an LD provider with `asyncWithLDProvider`.
4. `App` renders loading and error states until provider setup completes.
5. `AppContent` gets the SDK client with `useLDClient()` and stores it through `initializeFeatureToggle(ldClient)`.
6. Feature checks in components call `FT(flagKey, defaultValue)` from `src/services/FeatureToggle.js`.

## 4. Current flags used by the app

The current code uses these flag keys:

- `wxp-user-level-tnc`
- `partner-user-level-tnc`

Both are evaluated in `src/components/LandingPage.jsx` during initial page load to decide whether each button should be shown.

## 5. Current implementation behavior

- The app uses an anonymous user context with key `anonymous-user`.
- Bootstrapping is configured with `bootstrap: 'localStorage'`.
- Flag evaluation is one-time inside the `LandingPage` mount effect.
- Components do not subscribe to live flag updates after the initial evaluation.
- If the LD client is unavailable, `FT()` falls back to the provided default value.

## 6. Using a flag in component code

Use the wrapper service instead of calling the LD client directly.

```javascript
import { FT } from '../services/FeatureToggle';

const canShowUserButton = FT('wxp-user-level-tnc', false);
const canShowPartnerButton = FT('partner-user-level-tnc', false);
```

Prefer explicit default values when adding new checks.

## 7. Adding a new flag

1. Create the flag in LaunchDarkly.
2. Add the exact flag key to component logic through `FT('<flag-key>', false)`.
3. Verify the relevant environment has the intended targeting state.
4. Run the app and confirm the associated UI path changes as expected.

Example:

```javascript
const showNewBanner = FT('new-banner-enabled', false);
```

## 8. Validation checklist

When updating LaunchDarkly-related code in this repo, verify:

1. `public/config.json` contains the correct client-side ID.
2. `App` still renders a provider only after `initLaunchDarkly()` succeeds.
3. `initializeFeatureToggle(ldClient)` runs before components depend on `FT()`.
4. New flag keys exactly match the LaunchDarkly dashboard keys.
5. UI behavior in the target environment matches the flag's `on/off` state and fallthrough variation.

## 9. Troubleshooting

- Error: `Failed to load config.json`
  - Ensure `public/config.json` exists and contains valid JSON.
- Error: `LaunchDarkly client not initialized`
  - Ensure `AppContent` has already received `ldClient` and called `initializeFeatureToggle`.
- Wrong UI behavior
  - Verify the flag key spelling.
  - Verify the expected LaunchDarkly project and environment.
  - Check whether the environment is on, off, or targeted by rules.

## Notes

- This repo currently exposes feature flags through the `FT()` wrapper, not through `useFlags()`.
- The visible UI effect of the current flags is limited to the two buttons in `LandingPage`.
