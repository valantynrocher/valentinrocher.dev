# Product requirements — V1.0

## Information architecture

- Homepage: distinctive professional identity, promise, pillars, selected cases, about and segmented calls to action.
- Case studies: five detailed public stories, subject to publication approval.
- Approach: product framing, software engineering, practical AI usage, checks and limitations.
- About: professional journey, strengths, verifiable references and resume.
- Contact: differentiated paths for hiring and project discussions.

## Functional requirements

- Responsive and accessible layout.
- French and English pages with localized URLs, navigation and metadata; locale switch should preserve the current page when available.
- Content managed in version-controlled MDX/Markdown and JSON translations.
- Clearly labelled availability indicator, configurable without component edits.
- Direct email contact; downloadable French and English CV when approved files exist.
- Relevant LinkedIn, GitHub and optional Shakers profile links.
- Two interactive educational demos: seat allocation versus paid subscriptions; configurable business reference data.
- Rich but purposeful diagrams explaining engineering methodology, modular reuse, and budgeting UI.
- Selected privacy-friendly analytics with no excessive collection.
- Metadata, sitemap, robots, canonical/hreflang where appropriate, social previews.
- Reusable components and design tokens, but no unnecessary UI framework abstraction.

## Content acceptance

Each case must distinguish: business context, problem, exact personal responsibility, constraints, choices, outcome, limitations, and supporting evidence where available. Never invent metrics or client testimonials. A study cannot be published merely because it has been drafted.

## Internationalization

Translations must be complete, naturally written for each audience, and validated in CI. Shared factual data should not be duplicated in inconsistent locale-specific copies.

## Quality targets

Targets, not unconditional guarantees:
- Lighthouse: Performance >= 95, Accessibility = 100, Best Practices >= 95, SEO = 100, on defined reproducible audits.
- WCAG 2.2 AA as accessibility target, with manual checks (Lighthouse alone is insufficient).
- Core Web Vitals: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 in relevant field measurements.
- Zero TypeScript errors and Biome violations.
- Working primary user journeys on desktop and mobile.

## Implementation constraints

Preferred stack: Next.js App Router, React, strict TypeScript, Tailwind CSS, shadcn/ui **only where useful**, Motion, next-intl, MDX/JSON, Zod, Biome, pnpm, Vitest, targeted Playwright tests, GitHub Actions, Vercel. Verify current versions and compatibility (especially static generation, locale routing and content) before installing.

No monorepo, backend, auth, database, CMS or Kubernetes.

## Deployment and approvals

- Human acceptance gate 1: representative art-direction prototype.
- Human acceptance gate 2: complete site, content, privacy, technical QA.
- Do not publish production site or professional material without approval.
