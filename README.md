# Noah Curtis — Engineering Portfolio

A fast, single-page portfolio site. **All of your content lives in one file so
it's easy to keep current.**

## Files

| File | What it's for |
|------|----------------|
| `content.js` | **Edit this to update your site** — name, about, jobs, projects, skills, interests, contact. Clear instructions are at the top of the file. |
| `index.html` | Page structure. You rarely need to touch this. |
| `styles.css` | Look & feel. Change the accent color in one place (`--accent`) near the top. |
| `main.js` | Renders `content.js` into the page. No need to edit. |
| `assets/hiking.jpg` | Your hiking photo (extracted from the original Sony RAW file). |
| `assets/Noah_Curtis_Resume.pdf` | The downloadable résumé linked in the nav/hero. |

## Updating your content

1. Open `content.js` in any text editor.
2. Edit the text between the `"quotes"`.
3. To **add a job or project**, copy an existing `{ ... }` block, paste it right
   after, and edit it. Keep the commas between blocks.
4. Save and refresh the page.

To swap the résumé: replace `assets/Noah_Curtis_Resume.pdf` with your new PDF
(keep the same name), or point `contact.resumeFile` in `content.js` at the new file.

## Viewing it locally

Because the page loads files, open it through a tiny local server (double-clicking
the HTML also works in most browsers, but a server is more reliable):

```
py -m http.server 8123 --directory .
```

Then visit http://localhost:8123 in your browser.

## Publishing it (free)

The site is plain HTML/CSS/JS, so it hosts anywhere. Easiest option — **GitHub Pages**
(same as the inspiration site):

1. Create a free GitHub account and a new repository named `yourusername.github.io`.
2. Upload everything inside this `site/` folder to the repository.
3. In the repo: **Settings → Pages → Deploy from branch → main → / (root)**.
4. Your site goes live at `https://yourusername.github.io` within a minute or two.

Other one-click hosts that work the same way: Netlify (drag-and-drop the folder),
Cloudflare Pages, or Vercel.

## Notes

- Dark mode toggles from the sun/moon button and remembers your choice.
- The layout is responsive (looks good on phones and desktops).
- Fonts load from Google Fonts; if you ever host somewhere fully offline, the site
  still works — it just falls back to the system font.
