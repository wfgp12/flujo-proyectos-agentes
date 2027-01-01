# Security review

## 1. Dependencies
- Zero high or critical vulnerabilities in production dependencies. If one has no fix,
  document whether the code uses the vulnerable part and what mitigates it.
- Open Dependabot alerts: review each one.
- Abandoned packages (no release in more than two years) or with very few downloads in
  sensitive functions, such as authentication, cryptography or file uploads.

## 2. Secrets
- Full history with Gitleaks. Any real finding is critical and requires rotation.
- `.gitignore` covers `.env*` (except `.env.example`), service credentials and signing
  files.
- No secret with a public prefix in the frontend. In Expo, everything that starts with
  `EXPO_PUBLIC_` ends up inside the bundle and anyone can see it; other frameworks have
  equivalent prefixes.
- Credentials outside the repos but kept in synced or documents folders: recommend moving
  them to a password manager or to the hosting's secret manager.
- Production variables only in the hosting's and the CI's secret managers.

## 3. Configuration
- Production doesn't expose development routes: test session, seeds, Swagger if it
  shouldn't be public, stack traces in errors.
- CORS: only your own origins, no `*` when there are credentials.
- Security headers (helmet or equivalent).
- Request body size limit and strict validation: a whitelist of fields and rejection of
  unexpected ones.
- Database user with the least privilege and restricted network access.

## 4. Per endpoint: OWASP API Security Top 10 (2023 edition)

Build a matrix from the OpenAPI specification: one row per endpoint, one column per risk,
and mark ✓, ✗ or N/A with the evidence (an existing test or a reproduction request).

| Risk | What to check |
|---|---|
| API1 Broken object level authorization (BOLA/IDOR) | With two test users, A can't read, edit or delete B's resources by changing the id. The response is 404, not 403, so it doesn't confirm existence. There must be a test per resource. |
| API2 Broken authentication | Fixed JWT signature and algorithm, expiry enforced (the NFR's), strong secret kept out of the repo, provider token verified on the server, deleted account has no access, no user enumeration. |
| API3 Broken object property level authorization | `userId`, roles or computed fields can't be set from the body (mass assignment). Responses don't return internal fields. |
| API4 Unrestricted resource consumption | Rate limiting, pagination with a maximum size, date range limits on reports, maximum time on aggregations. |
| API5 Broken function level authorization | Admin or development routes unreachable for a normal user and turned off in production. |
| API6 Unrestricted access to sensitive business flows | Double submission of money operations (idempotency), race conditions between two writes, abuse of bulk operations. |
| API7 SSRF | No endpoint takes a URL that the server then requests; if one does, there is an allow list. |
| API8 Security misconfiguration | Section 3 of this file. |
| API9 Improper inventory management | Every exposed endpoint is documented; no old versions alive; environments identified. |
| API10 Unsafe consumption of APIs | Third-party responses (identity provider, payments) are validated; there are timeouts and error handling. |

Injection: with document databases, try operators in the body (for example
`{"field": {"$gt": ""}}`). Strict DTO validation must reject them with a 400. With SQL,
check that every query is parameterized.

## 5. Dynamic (only against the project's environment, with OK)
- ZAP baseline scan on the web and an API scan with the OpenAPI specification.
- Repeat the API1 and API6 cases by hand with two test accounts.
- Check that a 500 error doesn't leak internal details.

### Simulated attack (optional, before an official release)
ZAP looks for known weaknesses. A tool such as Strix sends AI agents to break in, and
reports what it managed to exploit. Offer it when the app handles money, personal data or
several users' data. It adds to sections 1–4, it doesn't replace them.

**Before launching it**, show the developer the target, the scan mode, the spending cap and
the model provider, and wait for their OK. Each of these must hold:
- The target is a test environment of the project, never production, with its own database
  and made-up data that can be restored. The attack is real and can change or delete data.
- Email, payments, the identity provider and any other third party are in test mode or
  listed as out of scope.
- Two test users made for this, so it can try to reach one's data from the other.
- If it also gets the code, it is a clean copy outside the repo: the tool can write to it.
- The developer accepts that the chosen model provider receives what the tool analyzes, and
  sets the key as an environment variable. Never ask for it in the chat.

**Afterwards:**
1. Confirm each finding by repeating its steps. Only what you reproduce goes into the
   report, with this skill's severity, not the tool's. The rest is "to verify".
2. Check that the scan finished and what it covered. Finding nothing, or stopping at the
   spending cap, doesn't mean the app is secure; say what wasn't tested.
3. Don't apply the tool's automatic fixes. Critical and high findings become `fix/`
   packages, so the tester writes the test that reproduces them first.
4. After the fixes, repeat the attack on those points. The release waits while a critical
   or high finding is open.
5. Restore the environment, delete the test users and revoke the key.

## 6. Frontend and mobile
- Where the token is stored: on the web, prefer memory or an `httpOnly` cookie over
  `localStorage`; on mobile, the platform's secure storage (for example
  `expo-secure-store`), not plain storage like `AsyncStorage`.
- Sign-out clears the token and the local state.
- Deep links and redirects: arbitrary URLs are not opened.
- Identity provider rules: authorized domains limited to your own.

## 7. Operations
- Reproducible deployment from `main` through CI, with no hidden manual steps.
- Production variables complete and documented in `.env.example` without values.
- Database backups and a restore tested at least once.
- Logs without personal data or tokens. Minimal alerts for outages or 5xx errors.
- Rollback plan: how to go back to the previous version and how long it takes.
- Privacy: deleting the account deletes everything (NFR), and there is a privacy policy if
  the app is published.
