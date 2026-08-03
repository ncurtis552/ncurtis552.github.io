# Hosting your portfolio (and keeping it editable)

Your site is a static website — the entire site is **this `site` folder**. Host it
anywhere free. Editing later is always the same: change `content.js` (or swap a
file in `assets/`), save, then re-upload / push. You never touch the layout.

> Only ever publish the contents of this `site/` folder. The other files in
> `C:\PORTFOLIO` (the `.py` scripts, `pptx_media`, RAW photo, original PDFs) are
> NOT part of the website — leave them out.

---

## Option A — GitHub Pages (recommended)

Free, professional URL, and you can edit content directly on github.com.

1. Create a free account at https://github.com
2. New repository, named exactly: `yourusername.github.io` (Public)
3. Upload everything inside this `site` folder (index.html, content.js, main.js,
   styles.css, DEPLOY.md, and the whole `assets` folder).
4. Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
5. Live in ~1 minute at `https://yourusername.github.io`

**To update later:** open `content.js` on github.com → click the pencil ✏️ →
edit → "Commit changes." Republishes automatically. To add a photo: "Add file →
Upload files" into `assets/`, then point to it in `content.js`.

---

## Option B — Netlify (easiest, no git)

1. Sign in at https://app.netlify.com (free)
2. Drag this `site` folder onto the deploy area → instantly live.
3. To update: drag the folder again, or link a GitHub repo for auto-deploy.

---

## Editing cheat-sheet

- **Text / jobs / projects / skills / photos** → `content.js` (instructions at top of file)
- **Accent color / look** → `styles.css` (the `--accent` variable near the top)
- **Résumé** → replace `assets/Noah_Curtis_Resume.pdf` (keep the name)
- **After editing CSS/JS**, bump the `?v=11` numbers in `index.html` to a higher
  number so visitors get the new version. (Plain `content.js` text edits usually
  just need a refresh / Ctrl+Shift+R.)

## Optional: custom domain

Both hosts let you attach a domain you own (e.g. `noahcurtis.com`) for free —
buy one from any registrar and follow the host's "custom domain" instructions.
