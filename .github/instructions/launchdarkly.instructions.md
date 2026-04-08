---
description: "Use when editing or reviewing LaunchDarkly integration, feature flag usage, or flag-driven UI behavior in this React app. Covers FT() usage, provider initialization, config.json loading, and the current TnC flags."
applyTo: "src/**/*.{js,jsx},public/config.json"
---

# LaunchDarkly Instructions

This project uses `launchdarkly-react-client-sdk` through a wrapper service in `src/services/FeatureToggle.js`.

## Current architecture

- `src/App.js` initializes LaunchDarkly by calling `initLaunchDarkly()`.
- `initLaunchDarkly()` loads the client-side ID from `public/config.json` and creates the provider with `asyncWithLDProvider`.
- `AppContent` gets the SDK client through `useLDClient()` and stores it with `initializeFeatureToggle(ldClient)`.
- Components evaluate flags through `FT(flagKey, defaultValue)` instead of calling the LD client directly.

## Current flag usage

The current codebase uses these exact flag keys:

- `wxp-user-level-tnc`
- `partner-user-level-tnc`

Both are evaluated in `src/components/LandingPage.jsx` to control button visibility.

## Guidance for changes

- Preserve the `FT()` wrapper pattern unless there is a deliberate refactor.
- Keep `public/config.json` as the runtime source for the client-side ID.
- If a new flag is added, use the exact LaunchDarkly key string in executable code.
- Prefer explicit default values when calling `FT()`.
- When changing initialization flow, preserve loading and error handling in `App.js`.
- Do not assume live flag subscriptions exist; the current implementation evaluates flags on initial mount.

## Validation expectations

When updating LaunchDarkly-related code, verify:

1. The provider still initializes before components use `FT()`.
2. `initializeFeatureToggle(ldClient)` still runs after `useLDClient()` resolves.
3. New or changed flag keys match LaunchDarkly exactly.
4. The affected UI behavior is testable from `LandingPage` or the relevant component.