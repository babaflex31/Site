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

Edit apps/web/src/config/profile.ts to update the profile text, company, school, roles, skills, social profile URLs and Flex Software invite. The Discord user ID is configured there.

## Discord profile and live presence

The avatar and live status use the public Lanyard service. Join the Lanyard Discord server and enable Discord activity sharing to expose presence and activity information.

The profile banner hash is fetched during the GitHub Pages build from the community-maintained dcdn.dstn.to profile endpoint. The actual banner image is loaded from Discord's CDN. This is an unofficial third-party profile-data source, so the script is deliberately optional: if it is unavailable or the account has no banner, the site keeps its normal cover design.

No Discord password, self-bot, bot token or private API key is stored in the repository.

## Flex Software Discord

The official Flex Software Discord invite is configured as companyDiscordInvite in apps/web/src/config/profile.ts.

## GitHub project cards

The Projects section reads public repositories from the GitHub API for babaflex31. It filters forks, archived repositories, empty repositories and this portfolio repository, then caches the result for the current browser session.

## Background media

The background video is loaded from apps/web/public/bg.mp4. It starts muted; visitors must explicitly enable audio. The page respects the operating system's reduced-motion preference.
