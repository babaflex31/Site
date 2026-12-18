# Babaflex — personal profile

Astro static portfolio deployed to GitHub Pages.

## Local development

    pnpm install
    pnpm --filter web dev

Build and type-check:

    pnpm --filter shared-types build
    pnpm --filter web typecheck
    pnpm --filter web build

## Profile configuration

Edit apps/web/src/config/profile.ts to update the profile text, company, school, roles, social profile URLs and Flex Software invite. The Discord user ID is configured there.

The stack is defined as `skillGroups`: each group has a label, a short note and a list of technologies. The list does not assign numeric proficiency scores.

## Navigation and command palette

A fixed top bar links to the Profile, Skills and Projects sections and highlights the section currently in view. The scroll progress bar sits above it.

Press <kbd>⌘K</kbd> / <kbd>Ctrl+K</kbd> (or `/`) to open the command palette. It filters across section jumps, theme toggle, copy actions (Discord handle, Flex Software invite) and social links. Arrow keys navigate, Enter runs, Escape closes.

## Skills

The Skills section renders `profile.skillGroups` in three columns with a per-item meter, plus a scrolling ticker of the whole stack. Groups reveal on scroll; the animation is skipped when the operating system prefers reduced motion.

## Discord profile and live presence

The avatar and live status use the public Lanyard service. Join the Lanyard Discord server and enable Discord activity sharing to expose presence and activity information.

The profile banner hash is fetched during the GitHub Pages build from the community-maintained dcdn.dstn.to profile endpoint. The actual banner image is loaded from Discord's CDN. This is an unofficial third-party profile-data source, so the script is deliberately optional: if it is unavailable or the account has no banner, the site keeps its normal cover design.

No Discord password, self-bot, bot token or private API key is stored in the repository.

## Flex Software Discord

The official Flex Software Discord invite is configured as companyDiscordInvite in apps/web/src/config/profile.ts.

## GitHub project cards

The Projects section reads public repositories and the profile summary from the GitHub API for babaflex31. It filters forks, archived repositories, empty repositories and this portfolio repository, renders the six most recently updated ones with a relative update date, and shows public repository / star / follower counts. The result is cached for the current browser session.

## Search engine metadata

`apps/web/public/robots.txt` and `apps/web/public/sitemap.xml` describe the site to crawlers, and `apps/web/src/layouts/Base.astro` emits a schema.org `Person` JSON-LD block with the canonical URL and same-as profile links.

## Background media

The background edit is loaded from apps/web/public/bg.mp4. It starts muted; visitors can enable audio from the control at the lower left. The page respects the operating system's reduced-motion preference.

## Visitor counter

The footer counter reads lifetime unique browser visitors from the Cloudflare Worker API. It uses a random ID in local storage; clearing browser storage or visiting from another browser counts as a new visitor. Create a KV namespace for the `KV` binding in `apps/api/wrangler.toml`, set its namespace ID, then deploy with `pnpm --filter api deploy`. Add the deployed Worker URL as the GitHub Actions repository variable `PUBLIC_ANALYTICS_ENDPOINT` so the Pages build can contact it. The counter stays unavailable until that endpoint is configured.
