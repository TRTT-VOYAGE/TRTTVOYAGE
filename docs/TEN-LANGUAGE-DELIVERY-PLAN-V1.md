# TRTT Voyage — Ten-Language Delivery Plan v1

**Status:** Implementation plan; no locale page or translation is claimed complete by this document.
**Repository:** `TRTT-VOYAGE/TRTTVOYAGE`
**Source language:** English (`en`)
**Required launch set:** `en`, `bn`, `it`, `ar`, `hi`, `es`, `fr`, `de`, `zh-CN`, `ja`.

## 1. Decision and scope

Deliver all ten language experiences together in one reviewed multilingual launch. Do not stage a partial language rollout and do not expose a language as available until its complete page, metadata, navigation and review checks pass.

Keep the existing Vanilla HTML, CSS and JavaScript stack. Do not add a framework, runtime dependency, translation API, analytics service or paid service.

Use stable locale paths:

| Locale | Language | Direction | Path |
|---|---|---|---|
| `en` | English (source) | LTR | `/en/` |
| `bn` | Bengali | LTR | `/bn/` |
| `it` | Italian | LTR | `/it/` |
| `ar` | Arabic | RTL | `/ar/` |
| `hi` | Hindi | LTR | `/hi/` |
| `es` | Spanish | LTR | `/es/` |
| `fr` | French | LTR | `/fr/` |
| `de` | German | LTR | `/de/` |
| `zh-CN` | Simplified Chinese | LTR | `/zh-CN/` |
| `ja` | Japanese | LTR | `/ja/` |

The existing root `/` remains a compatibility entry during rollout. It must identify English as its language and point its canonical metadata to the chosen English canonical URL. It must not silently redirect visitors or create a second indexable English copy. The implementation PR must make the canonical/root relationship explicit and test it.

## 2. Page and translation contract

Each locale must contain a complete, crawlable static page—not a JavaScript-only translation overlay, blank placeholder, browser auto-translation claim or page that merely changes the language label.

Translate all user-facing content consistently:
- Navigation, skip link, buttons, section headings and explanatory copy.
- All nine public destination-card names, summaries and link labels.
- Four guiding principles and their descriptions.
- Footer, accessibility labels and document title/description.

Keep brand names, repository names, URLs, product identifiers and the TRTT acronym unchanged where translation would damage identity or navigation. Preserve the meaning of the motto and principles; do not invent claims about product availability, revenue, deployment or readiness.

English is the source of truth. Machine-assisted drafts must be marked for review in the translation source notes. Human review is required before any locale is marked launch-ready. Legal, financial, safety-critical and sensitive public statements require human review.

## 3. Shared navigation and route behavior

- Show a visible, keyboard-operable language selector on every locale page.
- Switching language preserves the current page route where the equivalent translated page exists; otherwise it falls back to that locale's home page with a clear, non-deceptive behavior.
- Every selector option points to a real page in the ten-language set.
- Set the correct `html lang` and `dir` attributes. Arabic uses `lang="ar"` and `dir="rtl"`; all other locales use LTR.
- RTL must cover navigation order, alignment, spacing, cards, buttons, punctuation and mixed-direction brand names/URLs. Use logical CSS properties rather than broad left/right overrides.
- Keep the existing mobile navigation keyboard behavior and Escape handling.

## 4. SEO and metadata

Every locale page must have:
- A translated, unique `title` and meta description.
- A self-referencing canonical URL.
- Reciprocal `hreflang` alternates for all ten locales and `x-default`.
- Correct language metadata and a crawlable ordinary HTML link to every other locale.
- A sitemap update only after all ten pages exist and pass validation.

Do not publish hreflang entries for missing, empty, unreviewed or non-canonical pages. Do not fabricate structured data or ratings. The root English compatibility page must not compete with the English locale page in canonical/indexing signals.

## 5. Accessibility, typography and responsive quality

- Preserve semantic landmarks, heading order, skip navigation and visible focus.
- All controls need accessible names and keyboard operation.
- Keep touch targets practical on small screens; do not rely on hover.
- Confirm font coverage for Bengali, Arabic, Hindi, Simplified Chinese and Japanese. Do not assume the current system font stack renders every script correctly.
- Check translated text for clipping, overflow, awkward wrapping and layout expansion.
- Verify at 360, 390, 768, 1024 and 1440 CSS pixels, plus browser zoom.
- Respect `prefers-reduced-motion`.

## 6. Required automated acceptance tests

The implementation PR must add dependency-free Node tests that verify:
1. Exactly ten locale pages exist and each has a non-empty translated title, description and main content.
2. Every page declares the expected locale and direction.
3. Every page has a valid self-canonical URL and the same complete reciprocal hreflang set.
4. Every language selector target resolves to an existing locale page.
5. Every locale preserves the same nine public destination URLs and four principle sections.
6. No private repository, secret, personal/family detail or unverified production route is introduced.
7. Shared assets resolve from every locale path.
8. Arabic RTL rules are present and scoped; LTR pages remain LTR.
9. Existing keyboard navigation, reduced-motion and responsive source checks continue to pass.

Static tests do not replace rendered browser QA or human translation review. Record both separately.

## 7. Release gates and truthful status

| Gate | Evidence required | Current status |
|---|---|---|
| Existing English Hub shell | PR #3 merged; post-merge Hub Quality workflow passed | PASS |
| Locale source inventory | Ten locales and required copy inventory documented here | PASS |
| Ten static translated pages | Read-back of all ten pages | TODO |
| Human translation review | Reviewer and review record for each locale | NOT TESTED |
| SEO metadata / hreflang | Automated reciprocal-link tests and source read-back | TODO |
| Arabic RTL | Rendered RTL review at target widths | NOT TESTED |
| Font coverage | Script rendering review on supported devices | NOT TESTED |
| Responsive browser QA | Real browser checks at five target widths | NOT TESTED |
| Accessibility review | Keyboard and assistive-technology checks | NOT TESTED |
| Production deployment | Separate explicit Owner approval and post-deploy verification | BLOCKED / OWNER APPROVAL REQUIRED |

A green Node test is not proof of translation quality, browser rendering, accessibility conformance, search indexing or production deployment.

## 8. Implementation boundaries

- One focused implementation PR should add all ten locales together; do not merge a partial language launch.
- Preserve the current root English page until the canonical relationship is tested.
- Do not change domain, DNS, Blogger, Vercel, Cloudflare, deployment, provider settings or production routing.
- Do not add external translation APIs or send visitor data to translation services.
- Do not alter unrelated repository content or delete existing files.
- AI may prepare the implementation PR and evidence. Abu Taher reviews and merges.

## 9. Next implementation sequence

1. Confirm the English canonical/root relationship in source and tests.
2. Create all ten complete static locale pages and shared language navigation.
3. Add locale metadata, reciprocal hreflang and sitemap only when all pages are present.
4. Add Arabic RTL and script-font coverage.
5. Run automated tests and read back every changed file and the complete diff.
6. Obtain human translation review and perform rendered browser/accessibility QA.
7. Submit one PR. Production remains a separate Owner-controlled decision.

**Truth boundary:** This file is a delivery contract, not implementation evidence. The multilingual experience remains NOT IMPLEMENTED until the ten static pages, tests and review evidence exist.
