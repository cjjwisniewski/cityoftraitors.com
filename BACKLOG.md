# cityoftraitors.com — Backlog

## Open

### Plan Native Login, Article Posting & Community Features
- **Goal:** Scope and design what interactive functionality should live natively on `cityoftraitors.com` (vs. staying on Seeker, Lattice, or Discord):
  - **Discord OAuth Login:** Integrate the shared `City of Traitors` Discord OAuth app (`1577149423186739350`) so community members can sign in on `cityoftraitors.com` (and understand what backend/APIM/static-vs-dynamic hosting changes are needed alongside the current `$web` static build).
  - **Native Article / Chronicle Posting:** Evaluate adding an in-site editor/drafting/publishing workflow (with image uploads, preview, and role-gated author permissions) vs. continuing with Git-based Markdown posts under `src/lib/posts/`.
  - **Native Community Features:** Decide what else belongs directly on `cityoftraitors.com` (e.g., author profiles, member directory/portal linking to Seeker & Lattice, tournament report submission, decklist embeds, or comments/reactions).

### Enable Live Lattice Links Once Milestone 5 Is Deployed
- **Goal:** Once `lattice.cityoftraitors.com` is provisioned and live, update `CommunityTools.svelte`, `src/routes/+layout.svelte`, and `src/routes/about/+page.svelte` to remove Lattice's `"In Development"` tag, link the `Lattice` title and add `lattice.cityoftraitors.com` / `Demo` links in `CommunityTools.svelte`, and point the footer `Lattice` link directly to `LATTICE_URL` instead of `/#tools`.

### Publish Additional Chronicles / Tournament Reports
- **Goal:** Add 2–3+ more Premodern / Legacy tournament reports or deck writeups under `cityoftraitors.com/src/lib/posts/` to build out the Chronicles feed and make the archive feel active (the tag filter bar on `/` automatically activates once more than one post is published).
- **Formatting Reminder:** Include `title`, `date` (`YYYY-MM-DD`), `description`, `author`, and `tags` in frontmatter, and host any post photography locally under `cityoftraitors.com/static/assets/posts/<slug>/`.

### Discord Apps, Branding & Community Posts
- **Icons (1024×1024 Circular-Crop-Safe Vector PNGs):**
  - **City of Traitors (`1577149423186739350`):** Final vector PNG ready at `cityoftraitors.com/static/assets/discord-icon.png` for manual upload in the Discord Developer Portal.
  - **Seeker (`1352378366946447441`):** *(Applied via Discord Bot API on 2026-12-01; archive copy saved at `seeker.cityoftraitors.com/static/discord-icon.png`.)*
- **Ready-to-Paste Discord App Descriptions (≤ 400 chars):**
  - **City of Traitors (`1577149423186739350`):**
    > `Official sign-in portal for the City of Traitors Eternal Magic: The Gathering community — providing single sign-on across Seeker, Lattice, and cityoftraitors.com.`
  - **Seeker (`1352378366946447441`):** *(Applied via Discord Bot API on 2026-12-01.)*
    > `Automated Magic: The Gathering stock tracker and alert bot for City of Traitors. Monitors global marketplaces 24/7 and delivers instant restock DMs, daily digests, and /seeker slash commands.`
- **Discord Portal Checklist:**
  - **`City of Traitors` (`1577149423186739350`):** Do **NOT** invite to the Discord server (OAuth-only app; `GET /users/@me/guilds/{id}/member` uses the user's OAuth token). Confirm *OAuth2 → Redirects* includes `https://seeker.azure-api.net/auth/callback` and **`https://lattice.azure-api.net/auth/callback`** (plus `http://localhost:7071/api/callback` if needed for local dev).
  - **`Seeker` (`1352378366946447441`):** After verifying live Seeker sign-in works via `City of Traitors`, remove legacy OAuth2 Redirect URIs under *OAuth2 → Redirects*. **Keep untouched:** Bot Token, Public Key, Interactions Endpoint URL (`https://seeker.azure-api.net/auth/discordInteractions`), and Bot server membership/permissions.
- **Community Discord Posts (`#welcome`, `#rules`, Onboarding):**
  - Do **NOT** switch these posts to the `City of Traitors` app—they are posted via the **"Tezzeret" channel webhook** (created and managed by the Seeker bot in `seeker_functions/scripts/provision_discord_server.py`), and an OAuth-only app has no bot/webhook capability.
  - Once Lattice is live and the new `City of Traitors` icon is uploaded, update the `#welcome` and `#rules` embed text + thumbnail/footer icons in `provision_discord_server.py` (still sent via the Tezzeret webhook) so they introduce the full suite (`cityoftraitors.com`, `seeker.cityoftraitors.com`, `lattice.cityoftraitors.com`) instead of Seeker alone.
