# TRTTVOYAGE Hub — Master Architecture Blueprint v1

- **Project:** TRTT Voyage All-in-One Hub
- **Repository:** `TRTT-VOYAGE/TRTTVOYAGE`
- **Canonical domain:** `https://trttvoyage.com/`
- **Owner:** Abu Taher
- **Status:** OWNER-AUTHORIZED DOCUMENTATION BLUEPRINT · PRODUCT IMPLEMENTATION NOT STARTED
- **Version:** 1.0
- **Governance:** AI prepares scoped PRs; Owner reviews and merges.
- **Delivery principle:** one memorable public entry point, independently governed destination projects.

> **Purpose:** Make TRTTVOYAGE the central visitor entry point for the TRTT Voyage ecosystem while preserving existing repositories, product ownership, source history, private boundaries and deployment controls.

## 1. Executive decision

Use the existing public repository `TRTT-VOYAGE/TRTTVOYAGE` as the Hub repository. Do not create a duplicate `TRTT-HUB` repository unless the Owner later changes this decision.

The Hub is a **navigation and integration layer**, not an instruction to merge every product into one monorepo. Existing repositories remain independent sources of truth. The Hub may render its own landing page and provide verified route adapters or links to destination applications.

### Product principles

1. One canonical brand entry point: `https://trttvoyage.com/`.
2. Clear, accessible navigation to all verified destinations.
3. Preserve each project's Git history, CI, permissions, licence and release lifecycle.
4. Keep TheRules as constitution and DR-DK SOVEREIGN AI OS as orchestration/control plane.
5. Start with the lowest-risk integration: static Hub and verified outbound links; add same-domain path routing only after infrastructure inspection.
6. No SEO ranking promises, forced navigation loops or misleading live-status claims.

## 2. Intended visitor routes

These paths are proposed product routes. None is claimed to be live or deployed by this document.

| Route | Product / experience | Candidate source | Readiness |
|---|---|---|---|
| `/` | Main Hub, brand story and destination cards | This repository | Blueprint only |
| `/rules` | Constitution, governance and standards | `TRTT-VOYAGE/TheRules` | Source known; routing not tested |
| `/travel` | Flight, eSIM, travel discovery and tools | Source repository not yet mapped | **BLOCKED: identify and verify source** |
| `/saas` | SaaS showroom and free tools | `DR-DK-SAAS-NEW`, `Private-Algorithm-Free-Utility-Hub` | Candidate sources; route not tested |
| `/news` | AI/developer news and editorial content | `TRTT-Voyage-Publishing-Website` and existing Blogger setup | **BLOCKED: inspect current domain and publishing routes** |
| `/journey` | Learning and build journey | `TRTT-VOYAGE-LERLING-JOURNEY-FROM-DIAMOND-KING-` | Source known; routing not tested |
| `/founder` | Public founder profile | `ABU-TAHER` | Source known; routing not tested |

### Route registry contract

Before enabling a route, record:

- Stable route ID and path.
- Canonical destination URL or internal application entry.
- Source repository and verified owner.
- Public/private classification.
- Current host and deployment provider.
- Redirect, reverse-proxy or internal-rendering strategy.
- Authentication and privacy requirements.
- Health-check method, rollback and Owner approval record.
- Last verification date and evidence.

Do not infer a route's source from a repository name alone. In particular, do not map `/travel` to an unrelated publishing or SaaS project merely to fill the route table.

## 3. Repository and system boundaries

| Component | Role | Must remain true |
|---|---|---|
| **TRTTVOYAGE** | Public Hub and route registry | Owns Hub UI/config only; does not silently absorb other repos |
| **TheRules** | Canonical constitution, policies and design standards | Keep its current Vanilla HTML/CSS/JS site stack |
| **DR-DK-SOVEREIGN-AI-OS** | Governed orchestration and GitOps control plane | Does not gain unrestricted cross-repository or production authority |
| **DR-DK-SAAS-NEW** | SaaS product portfolio | Product source and lifecycle remain independent |
| **Private Algorithm Free Utility Hub** | Public utility tools | Verify each tool and its privacy behavior before linking |
| **TRTT Voyage Publishing Website** | Editorial and publishing source | Blogger/custom-domain setup must be inspected before path routing |
| **Learning Journey** | Learning content and experience | Preserve its existing repository and deployment |
| **ABU-TAHER** | Public founder profile source | Publish only Owner-approved public biography and links |
| **DK-IDEAS-GODOWN** | Research/reference warehouse | Private boundary; third-party candidates are not automatic reuse approvals |
| **Private Vault / backups** | Restricted archive and backup | Never expose or copy into public Hub |

### Monorepo decision

**Not selected for v1.** Copying existing repositories into `apps/` would duplicate code and split history while creating migration, permissions, CI and deployment risks. The initial Hub should connect existing destinations rather than move their source.

A future monorepo proposal must include a per-repository inventory, ownership/licence check, dependency graph, migration and rollback plan, CI parity, secret handling, deployment mapping and explicit Owner approval. No repository is deleted or archived as part of this blueprint.

## 4. Domain, routes and hosting architecture

### Canonical domain

- Public brand domain: `https://trttvoyage.com/`.
- Canonical URL policy must be decided after inspecting the current Blogger custom domain, Publishing Website, DNS zone, TLS and any existing Vercel/Cloudflare configuration.
- Avoid duplicate indexable copies of the same content across provider subdomains and path routes.

### Hosting options

**Option A — Hub landing page with verified destination links (recommended first release):**
- Deploy the Hub independently.
- Main domain serves the Hub.
- Cards navigate to each destination's current verified canonical URL.
- Lowest routing and migration risk.

**Option B — Same-domain path routing:**
- Main domain serves the Hub at `/`.
- A reverse proxy, edge routing layer or application gateway maps `/rules`, `/saas`, etc. to independently deployed origins.
- Each route requires verified origin, path/base URL support, asset path behavior, cookie/auth boundaries, canonical metadata, redirects and health checks.
- Do not implement until the current Blogger/domain setup is understood and a staging test passes.

**Option C — Monorepo with multiple apps:**
- Not part of v1. Requires a separate migration proposal and approval.

### Vercel and Cloudflare

Vercel and Cloudflare can coexist, but they are not automatically interchangeable and a single Git push does not prove two successful production deployments.

Before connecting either provider, inspect:
- Existing account/project ownership and repository connection.
- Build commands, output directories, framework/runtime and environment variables.
- Domain ownership, DNS records, nameservers, TLS and current Blogger settings.
- Cache behavior, redirects, headers, image paths and origin routing.
- Deployment permissions, logs, health checks and rollback.
- Whether one provider is primary and the other has a specific CDN, DNS or failover role.

Do not connect, disconnect, deploy, publish, change DNS/nameservers, edit environment variables or alter production settings during this documentation task. Production cutover requires separate explicit Owner approval.

## 5. Navigation and user experience

The Hub should provide:
- A clear hero identity: **WE ARE NOT A USER. WE ARE THE OS!**
- Six destination cards plus any additional verified products.
- Consistent header/footer and clear active-route state.
- Mobile-first layout, keyboard access, visible focus, sufficient contrast and reduced-motion support.
- Accessible labels and meaningful link text; no misleading buttons.
- Private destinations hidden from public navigation or explicitly labelled as private/unavailable.
- A visible language selector once translated pages actually exist.

Do not use forced redirects or navigation patterns designed to trap visitors. The goal is easy discovery and user choice.

## 6. Ten-language standard

English (`en`) is the canonical source/default language. All ten languages are intended to launch together:

| Language | Locale | Direction | Proposed prefix |
|---|---|---|---|
| English | `en` | LTR | `/en/` |
| Bengali (Bangladesh) | `bn` | LTR | `/bn/` |
| Italian | `it` | LTR | `/it/` |
| Arabic | `ar` | RTL | `/ar/` |
| Hindi | `hi` | LTR | `/hi/` |
| Spanish | `es` | LTR | `/es/` |
| French | `fr` | LTR | `/fr/` |
| German | `de` | LTR | `/de/` |
| Chinese (Simplified) | `zh-CN` | LTR | `/zh-CN/` |
| Japanese | `ja` | LTR | `/ja/` |

Requirements:
- Locale switcher preserves the current content route where a translation exists.
- Correct `html lang`, canonical URL and reciprocal `hreflang` values.
- Arabic RTL tested across layout, navigation, typography, forms and mixed-direction text.
- No empty or fabricated locale pages.
- AI/machine translation is not represented as human-reviewed. Human review is required for legal, financial, safety-critical and sensitive content.
- Verify font coverage, truncation, mobile layout, accessibility and metadata before release.
- TheRules' own Vanilla stack exception remains unchanged; this Hub blueprint does not authorize changes to TheRules.

The locale prefixes above are proposed. Their interaction with the unprefixed default route and the business routes must be resolved in the implementation design; do not generate duplicate or conflicting canonical URLs.

## 7. SEO and discoverability

The Hub should use:
- One clear page title and meta description per indexable page.
- A coherent heading hierarchy and descriptive internal links.
- Canonical URLs and correct language alternates.
- XML sitemap and robots policy reflecting only real, indexable pages.
- Open Graph/social metadata with owned or licensed imagery.
- Structured data only when accurate and eligible; never fabricate reviews, ratings, business details or organization claims.
- Link checks and periodic read-only SEO audits through the separately specified [GitHub SEO Spider Web](https://github.com/TRTT-VOYAGE/DR-DK-SOVEREIGN-AI-OS/blob/main/docs/GITHUB-SEO-SPIDER-WEB-BLUEPRINT-V1.md).

Relevant contextual links between first-party repositories can help contributors and visitors discover related projects. A dense reciprocal link graph is not a ranking trick: cross-linking does not guarantee Google rankings, GitHub search visibility, traffic, dwell time or revenue. Avoid irrelevant link farms, keyword stuffing, doorway pages and forced loops.

## 8. Proposed technical stack

The technology decision is conditional on the actual repository and hosting requirements:

- For a new interactive Hub application, TypeScript + Node.js is the preferred TRTT Voyage product default.
- Use semantic HTML and accessible CSS; choose a UI framework only when the requirements justify it.
- Reuse the established TRTT design tokens from TheRules rather than inventing a competing palette.
- Do not add a database, authentication, analytics tracker, paid translation API or external service until a concrete requirement and privacy review justify it.
- Start with a static/low-dependency Hub if verified route cards meet the initial need.
- Keep secrets out of source, logs and public configuration. Use provider-managed secret storage only after Owner approval.

This is a technology direction, not evidence that a framework, application, database or provider integration has been implemented.

## 9. Security, privacy and governance

- Follow TheRules and the Owner Memory & GitHub Operating Rules.
- Abu Taher is the human Owner. AI agents are workers and have no independent CEO, merge, release or production authority.
- Use feature branches and focused PRs; never push directly to `main`.
- AI prepares PRs; Owner reviews and merges. No self-merge, branch deletion or force-push.
- Current trigger freeze: **T-0 through T-99 only**.
- Keep passwords, tokens, private keys, cookies, personal/family/health details and Private Vault content out of this public repository.
- Apply least privilege to GitHub and hosting connections.
- Review all third-party code, fonts, icons, images and assets for provenance, licence and commercial rights.
- Free/no-cost first; paid services require separate Owner approval.
- No production edits, DNS changes, deploys, publishing, billing or live scans are authorized by this blueprint.

## 10. Verification and acceptance gates

| Gate | Evidence required | Status at blueprint creation |
|---|---|---|
| Repository identity | GitHub owner/name, visibility, default branch | Verified |
| Route inventory | Each route mapped to real source and canonical URL | TODO |
| Current domain baseline | Blogger, DNS, TLS, Vercel and Cloudflare inspection | NOT TESTED |
| Hub UI | Responsive and accessibility checks at 360, 390, 768, 1024 and 1440 px | NOT TESTED |
| Route behavior | Direct load, refresh, navigation, redirects, assets and 404 handling | NOT TESTED |
| Multilingual | Ten locales, hreflang, canonical and Arabic RTL | NOT TESTED |
| SEO | Metadata, sitemap, robots, structured data and link checks | NOT TESTED |
| Security/privacy | Headers, secrets, dependency and data-flow review | NOT TESTED |
| Deployment | Staging deployment, logs, health check and rollback | NOT TESTED |
| Production | Explicit Owner approval and post-deploy verification | BLOCKED / OWNER APPROVAL REQUIRED |

A documentation PR is not proof of a functioning website. A successful build is not proof of correct DNS or production routing. Every status must name the check and its evidence.

## 11. Phased delivery

### Phase 0 — Blueprint and repository foundation
- Document the route map, roles, governance and hosting constraints.
- Add repository-level agent instructions.
- Keep this PR documentation-only.

### Phase 1 — Hub shell
- Implement a static, responsive landing page and accessible destination cards.
- Use only verified destination links.
- Add automated link and HTML checks.

### Phase 2 — Route integration
- Verify each source and domain.
- Decide between outbound links and same-domain reverse proxy.
- Test staging routes, direct loads, refreshes, assets and error behavior.

### Phase 3 — Multilingual launch
- Build all ten locale experiences together.
- Add locale metadata, canonical/hreflang and Arabic RTL support.
- Complete human review for sensitive translations.

### Phase 4 — SEO and quality
- Run read-only SEO Spider Web audits.
- Fix evidence-backed issues in source repositories through separate PRs.
- Re-test and preserve audit reports.

### Phase 5 — Hosting and deployment
- Select primary origin and any justified secondary provider.
- Validate CI/CD, permissions, environment, monitoring and rollback in staging.
- Obtain explicit Owner approval before production cutover.

## 12. Change control

Any change to route ownership, source repository, domain, DNS, hosting provider, authentication, billing, privacy behavior, framework, monorepo strategy or production deployment is a scope change. Document the proposal, impact, dependencies, risks, rollback and acceptance tests, then obtain explicit Owner authorization before implementation.

**Current truth status:** Blueprint documented. Hub application, route forwarding, multilingual pages, SEO audit execution, Vercel/Cloudflare integration and production deployment are **NOT IMPLEMENTED / NOT TESTED**.
