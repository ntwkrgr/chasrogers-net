# App page design

**Why:** each app needs a public page at `chasrogers.net/<app>`. Coregulation Journal comes first; Darlo reuses the layout later.

**Look (approved mockup, 2026-12-30):** the structure of [automatic-app-landing-page](https://github.com/emilbaehr/automatic-app-landing-page) (MIT): iPhone on the left, icon, name, tagline, price, and App Store badge on the right, features below. One column under 820px. Colors are teal `#2D6E6E`, deep teal `#11302F`, coral `#F08A66`, and cream `#F8F0E2`, in Nunito. A coral line starts jagged and settles as it passes behind the phone.

**Links:** "Chas Rogers" goes to `/`. Support and Privacy go to the app's public support repo, the only home of the privacy policy.

**App Store data:** icon and price are fetched once per build. If the lookup fails, the build uses the copies in the repo.

**Approaches:** (1) rebuild in Astro with one shared layout: picked, one build and one place to change the design. (2) Keep Jekyll: rejected, needs one template copy per app and a second build tool.

**Profile page (added 2026-12-30):** the devportfolio template with content from Chas's LinkedIn. Anything LinkedIn didn't show (school, degree year, job details) is left out, not guessed.

**Not included:** Darlo's page and publishing to `chasrogers.net`.
