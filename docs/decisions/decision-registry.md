# Product decision registry — V1.0

All entries below summarize **approved directions** from the framing conversation. They are not a claim that code, assets, domain settings or case studies have already been implemented.

| ID | Topic | Decision |
|---|---|---|
| DEC-001 | Brand | Independent personal professional identity. |
| DEC-002 | Audiences | Both hiring teams and prospective clients. |
| DEC-003 | Value | Address business needs through operational software. |
| DEC-004 | Experience base | Innovance, Neylia V1 and Neylia V2. |
| DEC-005 | Social proof | Seek authenticated professional references; currently pending. |
| DEC-006 | Title | Product Builder. |
| DEC-007 | Posture | End-to-end builder: clarify, design, build, deploy and improve. |
| DEC-008 | Pillars | Business understanding; end-to-end autonomy; AI-augmented engineering. |
| DEC-009 | Segments | Primary: SMEs; secondary: startups/software publishers and founders; hiring teams separate. |
| DEC-010 | Offering | Bespoke business software; AI integrations, process automation and modernization as complements. |
| DEC-011 | Narrative | Three headline stories, two supporting stories; preserve detailed private case records. |
| DEC-012 | Promise | **Du besoin métier au logiciel opérationnel.** |
| DEC-013 | Ecosystem | Independent personal site as hub, LinkedIn/GitHub/CV/references as supporting assets. |
| DEC-014 | Structure | Concise homepage with detailed Cases, Approach, About and Contact pages. |
| DEC-015 | Art direction | **Expressive Product Engineering**: distinctive, colorful, narrative, premium, not an agency template. Explicit rejection of **AI slop** and generic SaaS design. |
| DEC-016 | Localization | French + English in V1; maintainable static versioned translation. |
| DEC-017 | Technical | Next.js/React/TypeScript/Tailwind, conditional shadcn/ui, Motion, next-intl, MDX/JSON, Zod, Biome, pnpm, Vitest, GitHub/Vercel. No backend/DB/CMS/monorepo. |
| DEC-018 | Demonstration | Option B: 5 narratives, 2 interactive educational demos, public site code. Option C immersive experience as later target. |
| DEC-019 | Conversion | Option B: one identity with differentiated hiring/client contact journeys. |
| DEC-020 | Engineering | Option B: pragmatic architecture, structured AI context, deterministic CI quality gates, targeted tests including critical Playwright paths. |
| DEC-021 | Acquisition | **Option A: passive presence**, active direct applications; no fixed LinkedIn content cadence. |
| DEC-022 | Identity infrastructure | Option B adapted to **already-owned valentinrocher.dev**; no required extra domains; GitHub + Vercel; DNS/mail configuration to verify. |
| DEC-023 | Execution | Option B: autonomous implementation with exactly two human gates: art direction and final acceptance before production. |

## Amendments and constraints

- **DEC-015 amendment:** explicitly avoid AI-generated-looking generic layouts, repetitive cards/badges/gradients/glassmorphism, gratuitous motion and empty sales copy. The desired result is a carefully composed editorial experience with meaningful, case-specific interaction. Color and animation are permitted when intentional.
- **DEC-018 scope:** V1 is polished and demonstrative; immersion is the future V2 direction. Do not design V1 as a disposable mockup.
- **DEC-021 correction:** do not silently substitute the previously proposed targeted publishing cadence. Passive is the confirmed choice.
- **DEC-022 correction:** no .com/.fr acquisition is required; the owned .dev domain is canonical. Cloudflare DNS is a proposal pending verification, not a confirmed existing configuration.
- **DEC-023:** agents may perform reversible implementation decisions but cannot revise product positioning, invent professional evidence, authorize disclosure, or deploy before final approval.

## Decision change policy

Record any later reversal as a dated, explicit new decision. Do not quietly reinterpret confirmed choices. Changes to implementation details may be documented as engineering decisions without reopening product strategy.
