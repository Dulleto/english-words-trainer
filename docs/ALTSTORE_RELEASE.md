# AltStore Release & Update Runbook

This project is prepared for two distribution channels:
- AltStore Classic (`.ipa`)
- AltStore PAL (manifest/ADP flow)

It also supports fast OTA updates through EAS Update.

## 1) One-time setup

### 1.1 Expo / EAS account setup
1. Install EAS CLI:
   - `npm i -g eas-cli`
2. Login:
   - `npx eas-cli login`
3. Initialize build config (if needed):
   - `npx eas-cli build:configure`

### 1.2 iOS app identity/versioning
Configured in `app.json`:
- `expo.ios.bundleIdentifier`: `com.pengu.englishwordstrainer`
- `expo.ios.buildNumber`: starts from `1`, increment for each binary release
- `expo.version`: marketing version (for example `1.0.1`)
- `expo.runtimeVersion.policy`: `appVersion` (required for OTA strategy)

### 1.3 Source templates
Templates are in:
- `altstore/classic-source.json`
- `altstore/pal-source.json`

Before production, replace placeholder URLs (`https://example.com/...`) with your real URLs.

## 2) First release

### 2.1 Build binaries
- Classic profile:
  - `npm run build:ios:classic`
- PAL profile:
  - `npm run build:ios:pal`

### 2.2 Upload release assets
Upload generated artifacts to public hosting (GitHub Releases, S3, R2, CDN). URLs must be public and downloadable without auth.

### 2.3 Update source JSON
You can update source files manually or with helper script.

Helper script example (Classic):
- `npm run altsource:update -- --source altstore/classic-source.json --version 1.0.1 --build 2 --url https://your-host/app-1.0.1.ipa --size 12345678 --notes "Bug fixes" --min-os 15.0`

Helper script example (PAL):
- `npm run altsource:update -- --source altstore/pal-source.json --version 1.0.1 --build 2 --url https://your-host/pal/1.0.1/manifest.json --size 12345678 --notes "Bug fixes" --min-os 17.4`

### 2.4 Publish source files
1. Push source JSON files to a public repo/host.
2. Share source URLs with users:
   - Classic users add URL of `classic-source.json`
   - PAL users add URL of `pal-source.json`

## 3) Ongoing update workflow

## 3.1 Binary update (new IPA/manifest)
Use when native code/config/permissions changed.

1. Bump versions:
   - `expo.version` (for example `1.1.0`)
   - `expo.ios.buildNumber` (for example `3`)
2. Build (`build:ios:classic` and/or `build:ios:pal`)
3. Upload artifacts
4. Update source JSON (new version goes first)
5. Publish source changes

## 3.2 OTA update (JS/UI only)
Use when only JavaScript/TypeScript/UI logic changed.

- Staging:
  - `npm run ota:staging -- --message "Your update message"`
- Production:
  - `npm run ota:production -- --message "Your update message"`

Do not change source JSON for OTA-only releases.

## 4) Release checklist

- [ ] `app.json` version + buildNumber are correct
- [ ] Correct build profile used
- [ ] Artifact URL is public and stable
- [ ] Source JSON validates and version is first in `versions[]`
- [ ] `bundleIdentifier`, `version`, `buildVersion` match binary metadata
- [ ] Install test from source works on test device
- [ ] Update test from previous version works
- [ ] OTA test on installed build works (for JS-only release)

## 5) Notes about PAL
PAL has additional platform/distribution requirements outside this repo (for example package format and policy/compliance requirements). Keep PAL source and assets in a dedicated release path to avoid mixing with Classic artifacts.
