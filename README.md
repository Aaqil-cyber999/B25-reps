# FIT B25 Election Portal

A small, dependency-free election site for the B25 Level 2 representative
election. Plain HTML, CSS and JavaScript — no build step, frameworks or
external CDN requests.

## Structure

- `index.html` — hero, ticker, essentials bento, mechanics tabs, roster and results.
- `styles.css` — dark editorial layout, typography and responsive rules.
- `app.js` — election settings, programme mechanics, nominee roster, countdown and links.
- `.nojekyll` — tells GitHub Pages to serve the files without Jekyll.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Customise before publishing

Everything editable lives at the top of `app.js`:

- `election.voteUrl` — paste the Google Form link. Until then the vote button
  explains that the link is not configured.
- `election.opensAt` / `election.closesAt` — ISO dates such as
  `2027-04-11T08:00:00`. Leave them empty to show `Dates TBA`.
- `election.resultsUrl` — optional link to a results document or sheet.
- `candidates` — replace the placeholder nominees with the real B25 list.
  Each entry has `name`, `index`, `degree` (`AI`, `IT` or `ITM`) and `gender`.
  Add an optional `photo: "images/name.jpg"` to show a portrait in the roster;
  the row falls back to initials if the image cannot load.
- `programs` — the text, vote counts and seat dots shown in the mechanics tabs.

If the B25 seat rules differ from the reference election, update the `programs`
array and the hard-coded seat labels in the hero and results sections.

## Photos

Put images in an `images/` folder and reference them from `candidates`:

```js
{ name: "Full Name", index: "25XXXXX", degree: "IT", gender: "Female", photo: "images/full-name.jpg" }
```

Keep each image compressed (roughly 100–300 KB) so the site stays fast.

## Publish

Push to `main` on <https://github.com/Aaqil-cyber999/B25-reps>. GitHub Pages is
already configured to deploy from `main` / root at
<https://aaqil-cyber999.github.io/B25-reps/>.
