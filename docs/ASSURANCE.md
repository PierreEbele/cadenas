# Security assurance case

**English** · [Français](ASSURANCE.fr.md)

This document explains why cadenas meets its security requirements,
described in [SECURITY.md](../SECURITY.md#what-cadenas-guarantees):

1. **Confidentiality**: without the password, the content of an encrypted
   file cannot be read.
2. **Integrity**: any modification, truncation or reordering of an encrypted
   file is detected, and cadenas never returns altered content.
3. **Locality**: on the website, neither the files nor the password leave
   the device.

It covers the elements the OpenSSF asks for: threat model, trust
boundaries, secure design principles, common weaknesses countered.

## Threat model

**What we protect**: the content of the files and the passwords.

**Attackers considered**:

- someone who obtains the encrypted file (theft, leak from an online
  storage, interception) and tries to read it, possibly with a lot of
  computing power (brute force on the password);
- someone who modifies the encrypted file to alter the decrypted content or
  to exploit the program (malformed file, extreme parameters);
- a third-party script or service trying to exfiltrate data from the page;
- an attack on the release pipeline (modified package, image or
  executable) by someone who does not control the maintainer's GitHub
  account; see "Release pipeline compromise" below for what is and is not
  covered.

**Out of scope**: an already compromised device (spyware, keylogger), a
malicious browser, a weak password chosen despite the warnings, the name
and approximate size of the file (visible), and a self-managed host serving
a modified site (hence the published checksums).

## Trust boundaries

```
 [ user ] ──password──▶ ┌────────────── device ──────────────┐
                        │ page (CSP connect-src 'none')       │
 [ encrypted file,    ─▶│   └─ worker: src/ (checks all)      │─▶ [ output file ]
   untrusted ]          └─────────────────────────────────────┘
 [ host / npm / ghcr.io ] ──signed, attested code──▶ (installed once)
```

- **File to decrypt**: untrusted. Every byte is validated before use (see
  below).
- **Website host**: trusted only to deliver the right code. Once the page is
  loaded, the CSP prevents it from sending anything. The integrity of the
  delivered code can be checked with the checksums and attestations of the
  releases, and the site build is reproducible.
- **Dependencies**: trusted by choice (audited libraries, versions locked in
  `package-lock.json`, watched by Dependabot).
- **Password**: provided by the user, never stored or sent.

## Secure design principles applied

| Principle | How cadenas applies it |
|---|---|
| Economy of mechanism | A single function (encrypt with a password), about 2,300 lines of code, 5 runtime dependencies. |
| No home-made crypto | Only published primitives (Argon2id, HKDF, HMAC-SHA256, XChaCha20-Poly1305), provided by audited libraries ([FORMAT.md](FORMAT.md)). The widely reviewed age format is offered as an alternative. |
| Secure defaults | Argon2id with 64 MiB and 3 passes, random 128-bit salts and nonces, 6-word passphrases (more than 77 bits of entropy). |
| Least privilege | CSP `default-src 'none'` and `connect-src 'none'` (frames only from the site itself, for streamed downloads); non-root, read-only Docker image without capabilities; GitHub workflows with `contents: read` by default. |
| Fail-safe defaults | On error, the CLI leaves no partial file (it writes to a temporary file renamed only on success); no chunk is decrypted if the header is not authenticated. |
| Complete mediation | Every chunk is authenticated before it is returned, and the last chunk is marked: truncation and reordering are detected. |
| Open design | Public code, format and tests; a frozen test vector and an independent reference implementation (`test/reference.test.js`). |
| Key separation | Separate keys for the header and the content, derived with HKDF using different labels. |

## Common weaknesses countered

| Weakness (CWE) | Countermeasure |
|---|---|
| Weak or broken crypto (CWE-327, CWE-328) | No SHA-1, MD5, CBC or ECB; 256-bit keys. |
| Predictable randomness (CWE-330, CWE-338) | Salts, nonces and passphrases come from the system's cryptographic generator; unbiased sampling for passphrases. |
| Nonce reuse (CWE-323) | Random 128-bit prefix per file and a counter per chunk (XChaCha20, 192-bit nonce). |
| Timing side channel (CWE-208) | The header MAC is compared in constant time. |
| Uncontrolled resource consumption (CWE-400) | Argon2id parameters read from a file are bounded (at most 256 MiB and 16 passes, about twenty times the default cost) before any computation; streaming, in constant memory. |
| Improper input validation (CWE-20) | Format recognized by allowlist (magic and version), unknown versions rejected, parameters checked, typed errors (`CadenasError`). |
| Path traversal (CWE-22, "zip slip") | Paths stored in archives are sanitized: no absolute path, no `.`, no `..`. |
| Exfiltration and script injection (CWE-79) | Strict CSP with no external or inline script; no third-party resource; no `innerHTML` fed by the user. |
| Exposure of sensitive information (CWE-200, CWE-532) | The password is never logged; input without echo in the terminal, escape sequences (arrow keys) ignored, terminal restored even on interruption; derived keys (Argon2id output, header and content keys) wiped from memory after use — the password itself, a JavaScript string, cannot be wiped; output files created readable by their owner only, temporary file deleted on interruption. |
| Vulnerable dependencies (CWE-1395) | Dependabot (npm, actions, Docker), CodeQL analysis on every push and every week, OpenSSF Scorecard. |
| Release pipeline compromise | Publication only by GitHub Actions (actions pinned by hash). Before anything is built, a first job checks the SSH signature of the tag and that it points to the commit of its version, with the `scripts/verify-tag.js` of the `main` branch rather than the one in the tagged tree; npm provenance, image signed with cosign, attestations and `SHA256SUMS` for the releases; reproducible site build. Limits: the workflows themselves are read from the tagged commit, so this check catches mistakes and a tag pushed by someone who can change the code but not the workflows; it does not stop someone who can push a tag and edit the workflows, nor someone who controls the maintainer's account (who can add a signing key). Recommended repository settings, outside the code: a tag ruleset that restricts creating, updating and deleting `v*` tags to the maintainer, and a protected GitHub environment for the publication jobs, bound to the npm trusted publisher. |

## Continuous verification

- Automated tests on every push (Linux, Windows and macOS), including
  property-based tests with fast-check on random or tampered inputs, and an
  interoperability test with the official `age` tool.
- End-to-end tests of the website in Chromium, Firefox and WebKit:
  encryption, offline mode, CSP actually enforced, no request leaving the
  site, accessibility audit.
- Test coverage of at least 80 %, enforced by CI.
- ESLint and CodeQL (`security-extended` queries) on every push.

## Quantum computers

A large quantum computer would threaten two things differently:

- **Public-key cryptography** (RSA, elliptic curves) would be broken by Shor's
  algorithm. cadenas uses none to encrypt files, in the `.cadenas` format or in
  the age passphrase format. A file copied today cannot be opened later that
  way, and a post-quantum key exchange such as ML-KEM would have nothing to
  replace.
- **Exhaustive search** would need fewer steps with Grover's algorithm: at best
  the square root of the number of guesses. The 256-bit keys keep a margin of
  about 128 bits.

The password is the weak point. The 77 bits of a 6-word passphrase would come
down to about 2³⁸ steps in theory. Each step would run Argon2id, with its
64 MiB of memory, on the quantum computer itself, and the steps run one after
the other: Grover's algorithm gains little from several machines. Longer
passphrases add a margin at little cost, 13 bits per word:
`cadenas passphrase --words 8`.

This is about the encryption of files. The signatures of releases rely on
elliptic curves, like those of most software today.

## Known limitations

The `.cadenas` format has not been audited by independent specialists yet.
This audit is planned in the [roadmap](../ROADMAP.md); its scope and the
questions for the auditors are in [AUDIT.md](AUDIT.md).

On GitHub Pages, which cannot send HTTP headers, the CSP arrives through a
`<meta>` tag. It protects the page itself, but browsers apply to a worker
(the encryption worker, the service worker) the policy of that worker's own
HTTP response, so on GitHub Pages the workers run without a CSP. The workers
only run the site's own code and make no network request; reaching them
would first require an injection into that code. The Docker image sends the
CSP as a header to every file, workers included: it is the most strictly
confined deployment.

The online site is served from its own domain, `https://getcadenas.com`:
it does not share its origin with any other page. Browsers do not isolate
paths within an origin, so a page on the same origin could open the site in
an iframe and read or change its content, password included, or message its
service worker. The old address, `https://pierreebele.github.io/cadenas/`,
only redirects to the dedicated domain. Anyone self-hosting the Docker image
should likewise give it a domain of its own, not a path next to other
pages.
