# Changelog

## Unreleased — 2026-12-02

- Security: removed `GET /ai/live-token`, which returned the Gemini API key to any signed-in client (against DD-5). The assistant's text chat now goes through `POST /ai/chat`; live voice is off until it runs through the API. Installed apps older than this build lose the assistant's chat until updated.
- `POST /ai/chat` keeps the last 20 messages and refuses an empty list (400).

## v0.2.1 — 2026-05-30

- RE-7 update-flow verification fire (Wave 6 close). No functional change vs v0.2.0.

## v0.2.0 — 2026-05-30

- Authentik PKCE mobile sign-in replaces Google Sign-In on Android (closes DD-17 GrapheneOS Sign-In blocker).
- AC-9 first-install verified end-to-end on GrapheneOS Pixel via F-Droid update.
- Removed @capgo/capacitor-social-login plugin + Google Cloud OAuth client dependencies.


## v0.1.1 — 2026-05-26

- RE-4 F-Droid update flow verification fire (P0 F-Droid Distribution Wave 4).

## v0.1.0 — 2026-05-26

- First F-Droid publication to household repo at https://fdroid.myluby.net/repo (RE-2 production fire).
- Android release-signed APK (alias `luby-release`, RSA 4096) replaces dev `/download/app.apk` route distribution.
