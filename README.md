# Babaflex — personal profile

Astro static portfolio deployed to GitHub Pages.

## Local development

\`\`\`bash
pnpm install
pnpm --filter web dev
\`\`\`

Build and type-check:

\`\`\`bash
pnpm --filter shared-types build
pnpm --filter web typecheck
pnpm --filter web build
\`\`\`

## Profile configuration

Edit \`apps/web/src/config/profile.ts\` to update the display name, company, school, roles, skills and social profile URLs.

Social profile URLs are kept in one place so they can be checked and updated without changing the page components.

## Discord live presence

The profile uses the public [Lanyard](https://github.com/Phineas/lanyard) presence API. No Discord bot token or API key belongs in the frontend.

1. Enable Developer Mode in Discord.
2. Copy your own numeric Discord user ID from your Discord profile.
3. Join the Lanyard Discord server linked from the Lanyard README so it can publish your presence.
4. Put the numeric ID in \`discordUserId\` in \`apps/web/src/config/profile.ts\`.

The widget can display the public Discord username/avatar, online status, an activity and Spotify listening details when Discord shares them. Do not put a password, bot token or private API key in this repository.

## GitHub project cards

The Selected Work section reads public repositories from the GitHub API for \`babaflex31\`. It filters forks, archived repositories, empty repositories and this portfolio repository, then caches the result for the current browser session.

## Background media

The background video is loaded from \`apps/web/public/bg.mp4\`. It starts muted; the visitor must explicitly enable audio. The page respects the operating system's reduced-motion preference.
