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
- 🟡 Cold starts: on 2026-11-28 `/api/ping` timed out for several minutes, then answered 200 in 22 s (free plan sleeping + DB restore at boot). An uptime monitor on `/api/ping` keeps it warm.
- ✅ zod 3 → 4 (`ZodError.errors` → `.issues` in 41 places, `z.record` key schemas, one typed cast) and undici 6 → 7: **0 high advisories**. Server 4,697 tests, CLI 178, client 433 (twice in parallel) green.
- ✅ Client tests made load-proof: 15 s test timeout, `flush()` waits 20 ticks (some failed only in a full parallel run on a busy machine).
- Kept on purpose: "FreeLLMAPI" in `deploy-credit.tsx` / `updates-dialog.tsx` credits the upstream open-source project.
