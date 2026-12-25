# cityoftraitors.com — Backlog

## Open

### Add Static Decklist Embed Component (`mdsvex`)
- **Goal:** Build a build-time Svelte/`mdsvex` component for Chronicles to render formatted MTG decklists (grouped mainboard/sideboard, card counts, one-click MTGO/Moxfield plaintext copy, optional mana curve) while keeping the site 100% static, self-hosted, and CSP-tight.

### Add Discord Thread Discussion Link (`discordThread` Frontmatter)
- **Goal:** Support an optional `discordThread` URL in post frontmatter that renders a clean *"Discuss this Chronicle on Discord →"* callout at the bottom of `cityoftraitors.com/src/routes/blog/[slug]/+page.svelte` (zero backend, zero moderation overhead, GDPR-clean).

### Document Low-Friction Guest Chronicle Submissions
- **Goal:** Add a concise submission note on `/about` (and/or a GitHub PR template / repo doc) explaining how community members can submit tournament reports via Discord (Markdown/Google Doc) or GitHub PR for editorial review and Git-based publishing under `src/lib/posts/`.

### Enable Live Lattice Links Once Milestone 5 Is Deployed *(Completed)*
- **Status:** Live in `CommunityTools.svelte`, `src/routes/+layout.svelte`, and `src/routes/about/+page.svelte` (links directly to `LATTICE_URL` and `LATTICE_DEMO_URL`).

### Publish Additional Chronicles / Tournament Reports
- **Goal:** Add 2–3+ more Premodern / Legacy tournament reports or deck writeups under `cityoftraitors.com/src/lib/posts/` to build out the Chronicles feed and make the archive feel active (the tag filter bar on `/` automatically activates once more than one post is published).
- **Formatting Reminder:** Include `title`, `date` (`YYYY-MM-DD`), `description`, `author`, and `tags` in frontmatter, and host any post photography locally under `cityoftraitors.com/static/assets/posts/<slug>/`.

### Audit & Remediate npm Security Vulnerabilities
- **Goal:** Enable GitHub Dependabot security alerts on `cjjwisniewski/cityoftraitors.com`, run `npm audit` inside a Node 22 container, and resolve reported advisories (CI reported 11 vulnerabilities during `npm ci` on Dec 22, 2026).

### Resize Post Images for the Editorial Column
- **Goal:** Downscale `prison-breach.webp` (1270×1297, 331 KB) and `r4.webp` (1400×1867, 306 KB) under `static/assets/posts/20260223/` to ~1000px wide for faster mobile loads inside the `72ch` column.

### Discord Apps, Branding & Community Posts
- **Icons (1024×1024 Circular-Crop-Safe Vector PNGs):**
  - **City of Traitors (`1577149423186739350`):** *(Uploaded manually; removed from `static/assets/` in `bd1dc8b` and pruned from `$web` by deploy orphan cleanup.)*
  - **Seeker (`1352378366946447441`):** *(Applied via Discord Bot API on 2026-12-01; archive copy saved at `seeker.cityoftraitors.com/static/discord-icon.png`.)*
- **Ready-to-Paste Discord App Descriptions (≤ 400 chars):**
  - **City of Traitors (`1577149423186739350`):**
    > `Official sign-in portal for the City of Traitors Eternal Magic: The Gathering community — providing single sign-on across Seeker, Lattice, and future community tools.`
  - **Seeker (`1352378366946447441`):** *(Applied via Discord Bot API on 2026-12-01.)*
    > `Automated Magic: The Gathering stock tracker and alert bot for City of Traitors. Monitors global marketplaces 24/7 and delivers instant restock DMs, daily digests, and /seeker slash commands.`
- **Discord Portal Checklist:**
  - **`City of Traitors` (`1577149423186739350`):** Do **NOT** invite to the Discord server (OAuth-only app; `GET /users/@me/guilds/{id}/member` uses the user's OAuth token). Confirm *OAuth2 → Redirects* includes `https://seeker.azure-api.net/auth/callback` and **`https://lattice.azure-api.net/auth/callback`** (plus `http://localhost:7071/api/callback` if needed for local dev).
  - **`Seeker` (`1352378366946447441`):** After verifying live Seeker sign-in works via `City of Traitors`, remove legacy OAuth2 Redirect URIs under *OAuth2 → Redirects*. **Keep untouched:** Bot Token, Public Key, Interactions Endpoint URL (`https://seeker.azure-api.net/auth/discordInteractions`), and Bot server membership/permissions.
- **Community Discord Posts (`#welcome`, `#rules`, Onboarding):**
  - Do **NOT** switch these posts to the `City of Traitors` app—they are posted via the **"Tezzeret" channel webhook** (created and managed by the Seeker bot in `seeker_functions/scripts/provision_discord_server.py`), and an OAuth-only app has no bot/webhook capability.
  - Once Lattice is live and the new `City of Traitors` icon is uploaded, update the `#welcome` and `#rules` embed text + thumbnail/footer icons in `provision_discord_server.py` (still sent via the Tezzeret webhook) so they introduce the full suite (`cityoftraitors.com`, `seeker.cityoftraitors.com`, `lattice.cityoftraitors.com`) instead of Seeker alone.

## Deferred / Out of Scope (Revisit Triggers)
- **Native Discord OAuth Login, In-Site CMS/Posting & Web Comments on `cityoftraitors.com`:** Intentionally deferred to preserve the zero-backend static `$web` architecture (near-$0 hosting, edge caching, tight CSP, zero cookie/GDPR surface) and keep live discussion in Discord.
- **Revisit Triggers:** Reconsider only if (a) 3–5+ recurring community authors want self-serve publishing (in which case prefer a Git-backed CMS such as Sveltia CMS or Pages CMS that commits to `src/lib/posts/` over building a custom backend), (b) members-only gated content is needed, or (c) Seeker and Lattice auth are consolidated behind a unified `.cityoftraitors.com` session hub.
