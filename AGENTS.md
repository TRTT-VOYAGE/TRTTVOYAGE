# TRTTVOYAGE Hub — Agent Instructions

Before substantive work, read:
1. [TheRules — canonical constitution](https://github.com/TRTT-VOYAGE/TheRules)
2. [Owner Memory & GitHub Operating Rules](https://github.com/TRTT-VOYAGE/TheRules/blob/main/docs/OWNER-MEMORY-AND-GITHUB-RULES.md)
3. [Hub Master Architecture Blueprint](docs/TRTTVOYAGE-HUB-MASTER-BLUEPRINT-V1.md)
4. The relevant source repository's current instructions before proposing an integration.

## Owner authority
- Abu Taher is the human Founder / Owner and final decision-maker.
- AI systems are workers. AI prepares scoped changes and PRs; Owner reviews and merges.
- Never self-approve, merge, delete branches, force-push, or push directly to `main`.
- Never deploy, publish, change DNS/domain settings, alter provider configuration, billing or production systems without separate explicit Owner approval.

## Repository purpose
- This repository is the public TRTT Voyage Hub and future Hub deployment source.
- It is a navigation/integration layer, not an automatic monorepo migration.
- Keep existing product repositories, Git history, CI, permissions, licences and release processes independent unless the Owner separately approves a migration.
- Do not expose private repositories, Private Vault content, credentials, personal/family/health information or raw private chats.

## Required workflow
`INTAKE → BLUEPRINT → INSPECT → PLAN → OWNER AUTHORIZATION → FEATURE BRANCH → IMPLEMENT → TEST → PR → READ-BACK → OWNER REVIEW → OWNER MERGE → POST-MERGE VERIFY`

- Inspect the target repository, branch, files, source ownership, licence, dependencies and current deployment before changes.
- Use feature branches and focused PRs.
- Read back every changed file and inspect the complete diff.
- Report PASS / FAIL / NOT TESTED / NOT VERIFIED / BLOCKED accurately.
- Current trigger freeze: **T-0 through T-99 only**.
- Free/no-cost first; paid services require separate Owner approval.

## Hub-specific constraints
- Treat all paths in the blueprint as proposed until their source and routing are verified.
- Do not guess a Travel source repository or invent a production URL.
- Inspect the existing Blogger/custom-domain configuration before path-based routing.
- Vercel and Cloudflare connections are not assumed. No DNS, deployment or provider changes in a documentation task.
- No SEO ranking guarantees, irrelevant reciprocal link farms, forced navigation loops or fabricated structured data.
- The initial product direction is a Hub with contextual links and verified route adapters; do not copy all repositories into `apps/` without a separately approved migration plan.
- Follow the official ten-language standard; English is the source language and Arabic requires RTL support.
- Preserve the design system and brand tokens defined by TheRules.
