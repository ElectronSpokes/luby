# Luby — tech debt

Each row is tagged by the risk of landing its fix: `[HIR]` high (coordinate consumers first), `[LIR]` low
(consumers known and bounded), `[SCOPED]` local (no hidden downstream). Convention: HALINOVA `CLAUDE.md`
"Tech-debt rows document downstream impact".

## TD-VOICE-UI-DEAD-UNTIL-RELAY `[SCOPED]`

*Noticed 2026-12-02, removing `GET /ai/live-token`.* Live voice is off, so in `src/components/AIAssistant.tsx`
nothing sets `isCalling` to true: the on-call branch, `endCall`'s teardown, `isMuted`, the five audio refs and the
`Mic`/`MicOff`/`PhoneOff`/`Volume2` icons are unreachable (`Loader2` and `VolumeX` were already unused). "Start
Call" shows a notice. **Kept on purpose** as the scaffold for the rebuild. **Fix:** rebuild voice through the API (a
server-side relay to Gemini Live, so the key stays on the server per DD-5) and reuse this UI, or delete it if voice
is dropped. **Pickup:** the P4 voice item on the roadmap.

## TD-FRONTEND-STILL-LISTS-GEMINI `[SCOPED]`

*Noticed 2026-12-02.* The front end no longer calls Gemini, but the root `package.json` still lists `@google/genai`
(not bundled), and the root `.env.example` still lists `GEMINI_API_KEY`. Both suggest the app holds a model key.
**Fix:** remove both (the API's `api/package.json` keeps its own). **Pickup:** the next front-end dependency change.

## TD-VAULT-STANDBY-GEMINI-KEY-STALE `[LIR]`

*Noticed 2026-12-02.* DD-6's amendment makes `/opt/luby/api/.env` the live source; Vault's `secret/data/luby/api`
is a standby copy. When the Gemini key is changed in `.env`, Vault keeps the old one. HALINOVA's AppRole is denied
on that path, so the build seat cannot update it. **Consumers:** none at runtime (`loadSecretsFromVault()`
short-circuits, per DD-6). **Fix:** update the Vault copy with a token that can write it, or retire the standby copy.
**Pickup:** the next key change, or a decision on DD-6.

## TD-TYPECHECK-RED-ON-MAIN `[SCOPED]`

*Measured 2026-12-02 on main `95aa97c`:* `npm run lint` (`tsc --noEmit`) reports 18 errors, none from the key
change: `src/components/Recipes.tsx` and `MenuPlanner.tsx` reference `query`, `setLoading` and `setResults` that do
not exist; `api/src/routes/meals.ts` and `recipes.ts` call a non-callable expression; `import.meta.env`/`.dir` are
untyped. *(A nineteenth was real and is fixed: `chatWithLuby` passed `sendMessage` a bare string, the SDK reads
`params.message`, so `POST /ai/chat` sent the model nothing. Fixed 2026-12-02; nothing called the route before.)*
The build passes
(Vite does not type-check). **Fix:** add the Vite/Bun type references and fix the five component and route sites.
**Pickup:** before `npm run lint` is made a gate.
