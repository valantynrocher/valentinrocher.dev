# valentinrocher.dev

Personal portfolio of **Valentin Rocher — Product Builder**.

> **Du besoin métier au logiciel opérationnel.**

**State:** bilingual homepage prototype awaiting art-direction approval (gate 1).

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

Next.js statically generates the two routes in `app/[locale]`. The locale is resolved at build time with next-intl. Edit short strings in `content/{fr,en}.json` and the approach in the corresponding MDX files. Fonts are served locally. The pnpm configuration only sets dependency build permissions.

`components/case-005/` keeps the Seats illustration, its fictional allocation rule and both sets of labels together for the future self-service SaaS demo.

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

## Review scope

Try assembling the layers in `components/ProductLayers.tsx` to reveal the product interface, then return to the exploded view. Check the keyboard controls, reduced motion, both locales and contact prompts. The site uses `noindex` during review. Case titles are provisional, contact prompts do not send messages, and CV files, full demos and case studies are outside this slice. Production requires separate approval.
