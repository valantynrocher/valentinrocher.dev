# Engineering doctrine

## Priorities

1. **KISS:** simplest correct implementation.
2. **YAGNI:** no feature or abstraction without evidence of near-term need.
3. **Separation of concerns:** factual content, presentation, interaction and configuration remain distinct.
4. **Progressive enhancement:** reading and core navigation work without ornamental animation.
5. **Context engineering:** versioned instructions and bounded task scope for AI agents.
6. **Deterministic quality gates:** automated checks independent of agent confidence.
7. **Human accountability:** product judgments, professional claims and acceptance remain human-controlled.

No blanket DDD or hexagonal architecture requirement for a portfolio. If interactive demos include genuine business rules, keep that domain logic in pure, testable TypeScript modules.

## Stack direction

Next.js App Router, React, strict TypeScript, Tailwind CSS, Motion, next-intl, versioned MDX/JSON, optional shadcn/ui primitives, Zod, Biome, pnpm, Vitest, targeted Playwright, GitHub Actions, Vercel.

Check actual dependency versions and interoperability before scaffolding. Avoid adding backend, database, auth, CMS, Kubernetes or monorepo.

## CI baseline

For every pull request / branch integration:
- Biome lint and formatting.
- TypeScript typecheck.
- Unit tests for demos' business rules.
- Static content schema validation and locale parity checks.
- Production build.
- Focused browser tests for locale switching, navigation, CV assets, contact and interactive demos.
- Automated accessibility checks and manual keyboard/reduced-motion review.
- Representative visual and Lighthouse checks in a repeatable environment.

A failed check should state the rule, file/location where possible, failure reason and actionable remedy. Do not enforce coverage percentages without risk justification.

## Test intent

Test business behavior and broken-user-journey risks, not arbitrary line coverage. Add focused regression cases for bugs. Ensure fictional demos behave honestly rather than merely animating happy-path mock data.

## Agent execution

- Read repository instructions and relevant scoped files first.
- Plan scoped modifications, validate assumptions against existing code, and run checks.
- Refrain from inventing release status or experience claims.
- Make reversible implementation decisions without asking.
- Escalate visual direction, scope changes, disclosure rights and final publication.
- Never mark checks “passed” without executing them.
- No autonomous public production launch without explicit final acceptance.

## Performance and accessibility

Treat the targets in `docs/product/requirements.md` as measured goals. Offer good reduced-motion behavior; design accessible keyboard operation into demos from the outset.
