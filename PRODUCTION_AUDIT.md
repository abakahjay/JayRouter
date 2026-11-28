# Production audit: JayRouter

Audited 2026-11-28 with the `production-ready-app` skill. TypeScript monorepo (server, client, CLI, desktop), Docker on Render (`https://jayrouter.onrender.com`), database backed up to FullBackendd.

## Tests run 2026-11-28
| Suite | Result |
|---|---|
| Server (vitest) | ✅ 4,697 passed, 8 skipped |
| CLI | ✅ 178/178 (was 177: Windows-only path assertion fixed) |
| Client | ✅ 433/433 (was 432: test still expected the old "FreeLLMAPI" name) |
| Build (server, CLI, client), lint | ✅ |

## Fixed
| Sev | Finding | Fix |
|---|---|---|
| 🟠 | `npm audit --omit=dev`: 24 (1 critical `proxy-addr`, 14 high incl. `multer`, `body-parser`, `compression`, `sharp`, `undici`, `vite`) | `npm audit fix` (non-breaking): 2 left (`zod` needs a major, `undici` a direct bump). All suites re-run green afterwards. |
| 🟢 | Two failing tests (name change, Windows paths) | Fixed. |

## Already good
Secrets only in Render (`sync: false`), sealed dashboard login, `RENDER-SECRETS.local.txt` git-ignored and never committed · `FREEAPI_BLOCK_PRIVATE_PROVIDER_URLS` (SSRF) · proxy and admin rate limits, token budget · `TRUST_PROXY=1` · encrypted, ed25519-signed DB backups · health check `/api/ping` · the old `localhost:8080` in the live bundle is gone.

## Open
- 🔴 **The live service did not answer on 2026-11-28** (`/api/ping` timed out after 150 s twice; it answered earlier the same day). Check the Render logs (boot failure or restart loop; the DB restore from FullBackendd runs at boot).
- 🟠 `zod` 4 upgrade and an `undici` bump for the last 2 advisories.
- 🟢 Client still says "FreeLLMAPI" in `deploy-credit.tsx` and `updates-dialog.tsx`.
