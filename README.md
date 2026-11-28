# Ahmed Shadman Rafid — academic website

Personal research website (TanStack Start + React + Tailwind), built as a static site for GitHub Pages.

- Live site: https://ahmed-shadman-rafid.github.io
- Admin panel: https://ahmed-shadman-rafid.github.io/admin_panel.html
- Repository: https://github.com/ahmed-shadman-rafid/ahmed-shadman-rafid.github.io

## Run locally

```sh
npm install        # first time only
npm run dev -- --port 4810
```

Then open http://localhost:4810. The admin panel is at http://localhost:4810/admin_panel.html.

## Where the content lives

- `src/content/site.ts` — name, intro, positions, email, links, navigation
- `src/content/data/*.json` — news, publications, ongoing work, projects, collaborations, research text (editable from the admin panel)
- `src/content/experience.ts`, `education.ts`, `awards.ts` — experience, education & skills, awards
- `public/Ahmed_Shadman_Rafid_CV.pdf` — the CV linked from the site
- `public/profile.jpg` + `src/content/data/profile.json` — the profile photo, uploaded from the admin panel's "Profile photo" page (until then `public/profile.svg` is shown as a placeholder)
- `public/admin-auth.json` — the admin login (a salted PBKDF2 hash, never the password itself), set from the admin panel's Settings page. Delete this file in the repository to reset a forgotten login.

## Publishing

Pushing to `main` on GitHub runs `.github/workflows/deploy.yml`, which builds the site and publishes it to the `gh-pages` branch. In the repository's Settings → Pages, choose "Deploy from a branch" → `gh-pages`.

The admin panel saves edits straight to GitHub. On its first visit, paste a fine-grained access token (resource owner: `ahmed-shadman-rafid`, only this repository, Contents: read and write) into Settings.
