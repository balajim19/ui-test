---
name: feature-toggle-inventory
description: 'Find and list exact feature toggles from source code. Use for LaunchDarkly flags, feature keys, wrapper-based checks such as FT(), and toggle inventories with file evidence.'
argument-hint: 'GitHub repository URL or local path to scan for feature toggles'
user-invocable: true
---

# Feature Toggle Inventory

## When To Use
- You need an exact list of feature toggles used in code.
- You need LaunchDarkly flag keys with source evidence.
- You need a toggle inventory for audit or documentation.

## Scope Rules
- Include source code files only.
- Exclude CI, environment, and deployment configuration.
- Report exact keys only, not inferred names.
- Require at least one concrete usage reference per key.
- Prefer executable call sites over prose documentation when both exist.

## Procedure
1. Determine scan target:
- If input is a GitHub repository URL, inspect repository source files.
- If input is a local repository path, scan files in that workspace.
2. Search for toggle usage patterns:
- LaunchDarkly APIs: `variation`, `useFlags`, `allFlags`, `ldClient`, `withLDProvider`, `asyncWithLDProvider`
- Wrapper and helper patterns: `FT(`, `isFeatureEnabled`, `featureFlag`, `featureToggle`
- React call sites: string literals passed to wrapper functions, SDK `variation(...)`, or flag lookup maps
3. Extract concrete keys from executable code paths.
4. Ignore keys that appear only in markdown or comments unless the same key is also present in code.
5. De-duplicate keys by exact string value.
6. Validate each key with at least one file-level evidence reference.
7. When possible, note the visible product behavior controlled by the flag.
8. Return results in the output format.

## Output Format
- Repository: `<owner/repo>` or `<local-path>`
- Total toggles found: `<number>`
- Toggles:
1. `<toggle-key>`
- Source: `<file path>`
- Evidence: `<short code snippet or API call>`
- Type: `<boolean|string|number|json|unknown>`
- Notes: `<optional>`

For LaunchDarkly-backed React repositories, include these notes when derivable from code:
- Wrapper function used for evaluation, if any
- File where the SDK provider is initialized
- Component or UI element affected by each flag

If none found:
1. State `No concrete feature toggles found`.
2. Provide searched patterns and scanned source locations.
