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

Edit \`apps/web/src/config/profile.ts\` to update the profile text, company, school, roles, skills and social profile URLs. The Discord user ID is already configured there.

## Discord live presence

The profile uses the public [Lanyard](https://github.com/Phineas/lanyard) presence API. No Discord bot token or API key belongs in the frontend.

The Discord presence widget can display the account name, avatar, online status, a game activity, custom status and Spotify listening details when Discord shares them.

To make your presence available:
1. Join the Lanyard Discord server linked from the Lanyard README.
2. Keep Discord activity sharing enabled for the activities you want displayed.

If the profile remains in the waiting state, check that the account has joined Lanyard and that Discord is sharing presence. A missing activity is not treated as an error.

## GitHub project cards

The Selected Work section reads public repositories from the GitHub API for \`babaflex31\`. It filters forks, archived repositories, empty repositories and this portfolio repository, then caches the result for the current browser session.

## Background media

The background video is loaded from \`apps/web/public/bg.mp4\`. It starts muted; visitors must explicitly enable audio. The page respects the operating system's reduced-motion preference.
