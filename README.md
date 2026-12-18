# valentinrocher.dev

Personal portfolio of **Valentin Rocher — Product Builder**.

> **Du besoin métier au logiciel opérationnel.**

**State:** bilingual V1 for final review (gate 2). The graphic direction and homepage hero passed gate 1.

## Purpose

Present professional experience, product thinking and engineering methodology to two audiences: hiring teams and prospective clients. One identity, two distinct contact paths.

## Documents

- [Vision](docs/product/vision.md)
- [Requirements](docs/product/requirements.md)
- [Roadmap](docs/product/roadmap.md)
- [Decision registry](docs/decisions/decision-registry.md)
- [Art direction](docs/design/art-direction.md)
- [Engineering doctrine](docs/engineering/engineering-doctrine.md)
- [Publication rules](docs/product/publication-policy.md)
- [Agent instructions](AGENTS.md)

## Publication boundary

This repository is **public**. Keep confidential professional source material, unapproved claims, customer data, private artifacts and credentials outside the repository. Professional case studies must be authorized and reviewed before publication. Interactive examples must be marked as educational reconstructions using fictional data.

## Development

Use Node.js 24 and pnpm 11.10.0. Run `pnpm install --frozen-lockfile` and `pnpm dev`, then open [French](http://localhost:3000/fr) or [English](http://localhost:3000/en). The root redirects to French.

Next.js statically generates twenty pages in `app/[locale]`. The locale is resolved at build time with next-intl. Edit short strings in `content/{fr,en}.json` and the approach in the corresponding MDX files. Fonts are served locally. The pnpm configuration only sets dependency build permissions.

The page keys in `content/site.ts` drive static path generation, language switching, canonical links and hreflang. Unknown combinations return a 404. Copy stays on the server except for the labels needed by each interaction. Case-specific keys in both dictionaries supply context, problems, trade-offs, illustrative lessons and the three unresolved evidence fields. The source labels are shared.

The access lab deliberately caps a fictional subscription at three seats. A single invite can wait at capacity. The directory lab projects entries onto the capabilities shared by the definition and the user's selection. Hiding a capability preserves values until reset or a definition change. Pure rules live in `components/case-005/access.ts` and `components/case-006/catalog.ts`.

## Checks

```sh
pnpm check
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium --only-shell
pnpm e2e
```

Playwright starts the production build on port 3210 and writes full-page captures to `test-results/`. The Quality workflow uploads them as the `chromium` artifact. For a local mobile audit with Chrome installed, run `pnpm start` after the build and, in another shell, `pnpm dlx lighthouse@13.8.0 http://localhost:3000/fr --chrome-flags="--headless" --output-path=./test-results/lighthouse.html`.

## Final review

- Start at `/fr` or `/en`. Check the approved hero, work selection, process, background and both footer links. Switch languages inside an article and at a demo anchor.
- In `/fr/realisations/libre-service#demo`, invite before increasing capacity, then replay in reverse order. In `/en/work/reference-data#demo`, enable capacity, change the name, switch to tools and clear both names.
- Check keyboard focus, motion preferences, long translations and mobile layouts. Inspect the Chromium captures and spot-check in other browsers and with assistive technology before launch.
- Replace provisional evidence notes only after private factual review, attribution and explicit publication clearance. Review the first-person method and translations. Remove draft notices only for approved content.
- Configure approved email, availability, LinkedIn, local portrait, CV paths and authorised references in `content/site.ts`. Check both mail subjects, downloads, profile destinations and final rights. GitHub uses the repository owner's handle.
- Indexing remains off. The review build emits noindex, blocks crawlers and leaves the sitemap empty. Keep previews blocked. Before an authorised release, scope indexing to production and cleared routes only, update the review tests accordingly, verify previews and check hosting, DNS, mailbox and any analytics choice. No tracking is installed.
- Keep the PR in draft. Production requires explicit authorisation.
