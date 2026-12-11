# Security Policy

## Supported Scope
This repository (`talim77/portfolio`) hosts the central developer portfolio and static interactive web demos for Talim Ansari (`@talim77`).

Security hardening across `@talim77` public repositories covers:
- **Cross-Site Scripting (XSS) Prevention:** Safe DOM text rendering (`textContent` / React JSX escaping), strict URL scheme allowlists (`https:`, `http:`, safe relative paths, raster image data URIs), and blocking `javascript:` / unsafe `data:text/html` / `data:image/svg+xml` payloads.
- **Content Security Policy (CSP) & Header Hygiene:** Strict per-page CSP policies eliminating inline `<script>` execution where applicable, `object-src 'none'`, `base-uri 'self'`, `referrer` policies, and `rel="noopener noreferrer"` on external `target="_blank"` links.
- **Authentication & Secret Management:** Zero hardcoded plaintext default PINs or credentials in source code, PBKDF2-SHA-256 salted password/PIN hashing, login brute-force cooldowns, and exclusion of local secrets/backups from public version control.
- **Backend & API Protections (AudioLab):** Explicit origin CORS configuration, upload size caps, audio extension allowlists, subprocess timeouts, IP rate limiting, and sanitized error responses.

## Reporting a Vulnerability
If you discover a security vulnerability in this portfolio or any linked `@talim77` public repository, please report it responsibly without exploiting user data or disrupting services:

1. **Do not** disclose sensitive exploits or leaked credentials publicly in issues or pull requests.
2. Open a **Private Security Advisory** on GitHub via the repository's **Security -> Advisories -> Report a vulnerability** tab, or contact `@talim77` directly through GitHub.
3. Include:
   - Affected repository and file/URL
   - Steps to reproduce or minimal proof of concept
   - Potential impact and suggested remediation (if known)

Reports will be reviewed promptly, and confirmed vulnerabilities will be patched and disclosed responsibly once resolved.
